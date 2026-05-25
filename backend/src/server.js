import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import { appendOrderToGoogleSheets } from "../../frontend/lib/googleSheets.js";
import { isValidPhone } from "../../frontend/lib/utils.js";
import { defaultProducts } from "./data/defaultProducts.js";
import { Product } from "./models/Product.js";
import { SiteSetting } from "./models/SiteSetting.js";
import { User } from "./models/User.js";
import { Order } from "./models/Order.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const mongoUri = process.env.MONGODB_URI;
const uploadsDir = path.resolve(process.cwd(), "uploads");
const adminSessions = new Map();
const defaultAdminUsername = String(process.env.ADMIN_USERNAME || "admin")
  .trim()
  .toLowerCase();
const defaultAdminPassword = String(process.env.ADMIN_PASSWORD || "admin123").trim();

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, uploadsDir);
  },
  filename: (_req, file, callback) => {
    const extension = path.extname(file.originalname || "").toLowerCase();
    const baseName = path
      .basename(file.originalname, extension)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    callback(
      null,
      `${baseName || "parfum"}-${Date.now()}${extension || ".png"}`,
    );
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (_req, file, callback) => {
    if (file.mimetype.startsWith("image/")) {
      callback(null, true);
      return;
    }

    callback(new Error("Seuls les fichiers image sont acceptes."));
  },
});

function normalizeSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function sanitizeProductPayload(body) {
  const sizes = Array.isArray(body.sizes)
    ? body.sizes
        .map((size) => ({
          label: String(size.label || "").trim(),
          price: Number(size.price || 0),
        }))
        .filter((size) => size.label && size.price > 0)
    : [];

  return {
    slug: normalizeSlug(body.slug || body.name || ""),
    name: String(body.name || "").trim(),
    category: String(body.category || "").trim(),
    shortDescription: String(body.shortDescription || "").trim(),
    longDescription: String(body.longDescription || "").trim(),
    image: String(body.image || "").trim(),
    notes: Array.isArray(body.notes)
      ? body.notes.map((note) => String(note).trim()).filter(Boolean)
      : [],
    sizes,
    featured: Boolean(body.featured),
    bestSeller: Boolean(body.bestSeller),
    popularity: Number(body.popularity || 0),
  };
}

function validateProductPayload(payload) {
  if (!payload.name || !payload.slug) {
    return "Le nom et le slug sont obligatoires.";
  }

  if (!["Homme", "Femme", "Mixte"].includes(payload.category)) {
    return "La categorie doit etre Homme, Femme ou Mixte.";
  }

  if (!payload.shortDescription || !payload.longDescription) {
    return "Les descriptions courte et detaillee sont obligatoires.";
  }

  if (!payload.notes.length) {
    return "Ajoutez au moins une note olfactive.";
  }

  if (!payload.sizes.length) {
    return "Ajoutez au moins une taille avec un prix valide.";
  }

  return "";
}

async function seedProductsIfNeeded() {
  const count = await Product.countDocuments();

  if (count > 0) {
    return;
  }

  await Product.insertMany(defaultProducts);
}

async function seedSiteSettingsIfNeeded() {
  const existing = await SiteSetting.findOne({ key: "homepage" });

  if (existing) {
    return;
  }

  await SiteSetting.create({
    key: "homepage",
    heroImage: "",
  });
}

async function seedAdminUserIfNeeded() {
  const existing = await User.findOne({ username: defaultAdminUsername });

  if (existing) {
    return;
  }

  await User.create({
    username: defaultAdminUsername,
    password: defaultAdminPassword,
    role: "admin",
  });
}

async function buildDashboardSummary() {
  const [productCount, featuredCount, bestSellerCount, categories, ordersCount] =
    await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ featured: true }),
      Product.countDocuments({ bestSeller: true }),
      Product.distinct("category"),
      Order.countDocuments(),
    ]);

  return {
    productCount,
    featuredCount,
    bestSellerCount,
    categoryCount: categories.length,
    ordersCount,
  };
}

function extractBearerToken(req) {
  const authorization = String(req.headers.authorization || "").trim();

  if (!authorization.startsWith("Bearer ")) {
    return "";
  }

  return authorization.slice("Bearer ".length).trim();
}

function requireAdminAuth(req, res, next) {
  const token = extractBearerToken(req);
  const session = token ? adminSessions.get(token) : null;

  if (!session) {
    return res.status(401).json({ error: "Authentification admin requise." });
  }

  req.adminUser = session;
  return next();
}

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN
      ? process.env.CLIENT_ORIGIN.split(",").map((value) => value.trim())
      : true,
  }),
);
app.use(express.json());
app.use("/uploads", express.static(uploadsDir));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/admin/login", async (req, res) => {
  const username = String(req.body.username || "")
    .trim()
    .toLowerCase();
  const password = String(req.body.password || "").trim();

  if (!username || !password) {
    return res.status(400).json({
      error: "Username et password sont obligatoires.",
    });
  }

  const user = await User.findOne({ username, role: "admin" });

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Identifiants invalides." });
  }

  const token = crypto.randomUUID();
  adminSessions.set(token, {
    id: user._id.toString(),
    username: user.username,
    role: user.role,
  });

  return res.json({
    token,
    user: {
      id: user._id.toString(),
      username: user.username,
      role: user.role,
    },
  });
});

app.get("/api/products", async (_req, res) => {
  const products = await Product.find().sort({ popularity: -1, createdAt: -1 });
  res.json({ products });
});

app.get("/api/products/:slug", async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });

  if (!product) {
    return res.status(404).json({ error: "Produit introuvable." });
  }

  return res.json({ product });
});

app.post("/api/uploads", requireAdminAuth, upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "Aucun fichier image recu." });
  }

  return res.status(201).json({
    imagePath: `/uploads/${req.file.filename}`,
  });
});

app.post("/api/products", requireAdminAuth, async (req, res) => {
  const payload = sanitizeProductPayload(req.body);
  const validationError = validateProductPayload(payload);

  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const existing = await Product.findOne({ slug: payload.slug });

  if (existing) {
    return res
      .status(409)
      .json({ error: "Un produit avec ce slug existe deja." });
  }

  const product = await Product.create(payload);
  return res.status(201).json({ product });
});

app.put("/api/products/:id", requireAdminAuth, async (req, res) => {
  const payload = sanitizeProductPayload(req.body);
  const validationError = validateProductPayload(payload);

  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const duplicate = await Product.findOne({
    slug: payload.slug,
    _id: { $ne: req.params.id },
  });

  if (duplicate) {
    return res
      .status(409)
      .json({ error: "Ce slug appartient deja a un autre produit." });
  }

  const product = await Product.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    return res.status(404).json({ error: "Produit introuvable." });
  }

  return res.json({ product });
});

app.delete("/api/products/:id", requireAdminAuth, async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ error: "Produit introuvable." });
  }

  return res.json({ success: true });
});

app.get("/api/admin/dashboard", requireAdminAuth, async (_req, res) => {
  const summary = await buildDashboardSummary();
  res.json({ summary });
});

app.get("/api/site-settings", async (_req, res) => {
  const settings = await SiteSetting.findOne({ key: "homepage" });

  if (!settings) {
    return res.json({
      settings: {
        key: "homepage",
        heroImage: "",
      },
    });
  }

  return res.json({ settings });
});

app.put("/api/site-settings/hero", async (req, res) => {
  const heroImage = String(req.body.heroImage || "").trim();

  const settings = await SiteSetting.findOneAndUpdate(
    { key: "homepage" },
    { key: "homepage", heroImage },
    {
      upsert: true,
      new: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  );

  return res.json({ settings });
});

app.post("/api/order", async (req, res) => {
  try {
    const body = req.body;
    const requiredFields = [
      body.fullName,
      body.phone,
      body.city,
      body.address,
      body.totalPrice,
    ];

    if (requiredFields.some((field) => field === undefined || field === "")) {
      return res.status(400).json({
        error: "Tous les champs obligatoires doivent etre renseignes.",
      });
    }

    if (!isValidPhone(body.phone)) {
      return res.status(400).json({
        error: "Le numero de telephone est invalide.",
      });
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return res.status(400).json({
        error: "Ajoutez au moins un parfum a la commande.",
      });
    }

    const invalidItem = body.items.find(
      (item) =>
        !item.perfume ||
        !item.size ||
        item.quantity < 1 ||
        item.unitPrice <= 0 ||
        item.totalPrice <= 0,
    );

    if (invalidItem) {
      return res.status(400).json({
        error: "Un ou plusieurs parfums de la commande sont invalides.",
      });
    }

    try {
      await appendOrderToGoogleSheets({
        ...body,
        status: "Nouvelle",
      });
    } catch (sheetError) {
      console.warn("Google Sheets append failed (probably unconfigured keys):", sheetError.message);
    }

    await Order.create({
      fullName: body.fullName,
      phone: body.phone,
      city: body.city,
      address: body.address,
      items: body.items,
      totalPrice: body.totalPrice,
      status: "Nouvelle",
    });

    return res.json({
      success: true,
      message: "Commande enregistree avec succes.",
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Impossible de traiter la commande.";

    return res.status(500).json({ error: message });
  }
});

app.get("/api/admin/orders", requireAdminAuth, async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use((error, _req, res, _next) => {
  const statusCode =
    error instanceof mongoose.Error.ValidationError ? 400 : 500;
  const message = error instanceof Error ? error.message : "Server error.";

  res.status(statusCode).json({ error: message });
});

async function startServer() {
  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing in backend/.env");
  }

  await mongoose.connect(mongoUri);
  await seedProductsIfNeeded();
  await seedSiteSettingsIfNeeded();
  await seedAdminUserIfNeeded();

  app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error(error);
  process.exit(1);
});
