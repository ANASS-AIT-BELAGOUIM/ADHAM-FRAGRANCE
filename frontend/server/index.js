import path from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { appendOrderToGoogleSheets } from "../lib/googleSheets.js";
import { isValidPhone } from "../lib/utils.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, "../dist");

app.use(cors());
app.use(express.json());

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

    await appendOrderToGoogleSheets({
      ...body,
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

if (existsSync(distDir)) {
  app.use(express.static(distDir));

  app.get(/.*/, (req, res) => {
    if (req.path.startsWith("/api/")) {
      return res.sendStatus(404);
    }

    return res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
