import { fallbackProducts } from "@/lib/productDefaults";

const API_ORIGIN =
  import.meta.env.VITE_API_ORIGIN ||
  (import.meta.env.DEV ? "http://localhost:4000" : "");
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (API_ORIGIN ? `${API_ORIGIN}/api` : "/api");

// LOCAL STORAGE RESILIENT CACHE UTILITIES
function getLocalProducts() {
  const local = localStorage.getItem("adham_products");
  if (!local) {
    localStorage.setItem("adham_products", JSON.stringify(fallbackProducts));
    return fallbackProducts;
  }
  try {
    return JSON.parse(local);
  } catch (e) {
    return fallbackProducts;
  }
}

function saveLocalProducts(products) {
  localStorage.setItem("adham_products", JSON.stringify(products));
}

function getLocalSettings() {
  const local = localStorage.getItem("adham_site_settings");
  if (!local) {
    const defaultSettings = { heroImage: "" };
    localStorage.setItem("adham_site_settings", JSON.stringify(defaultSettings));
    return defaultSettings;
  }
  try {
    return JSON.parse(local);
  } catch (e) {
    return { heroImage: "" };
  }
}

function saveLocalSettings(settings) {
  localStorage.setItem("adham_site_settings", JSON.stringify(settings));
}

function getLocalOrders() {
  const local = localStorage.getItem("adham_orders");
  if (!local) {
    localStorage.setItem("adham_orders", JSON.stringify([]));
    return [];
  }
  try {
    return JSON.parse(local);
  } catch (e) {
    return [];
  }
}

function saveLocalOrders(orders) {
  localStorage.setItem("adham_orders", JSON.stringify(orders));
}

function getLocalDashboardSummary() {
  const products = getLocalProducts();
  const orders = getLocalOrders();
  const featuredCount = products.filter(p => p.featured).length;
  const bestSellerCount = products.filter(p => p.bestSeller).length;
  const categories = Array.from(new Set(products.map(p => p.category)));
  
  return {
    productCount: products.length,
    featuredCount,
    bestSellerCount,
    categoryCount: categories.length,
    ordersCount: orders.length
  };
}

function toSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeProduct(product, index = 0) {
  const sizes = Array.isArray(product.sizes)
    ? product.sizes
        .map((size) => ({
          label: String(size.label || "").trim(),
          price: Number(size.price || 0),
        }))
        .filter((size) => size.label && size.price > 0)
    : [];

  const basePrice = sizes[0]?.price ?? Number(product.price || 0);

  return {
    id: product.id || product._id || `fallback-${index}`,
    slug: product.slug || toSlug(product.name || `product-${index}`),
    name: product.name || "Parfum",
    category: product.category || "Mixte",
    shortDescription: product.shortDescription || "",
    longDescription: product.longDescription || "",
    price: basePrice,
    sizes,
    notes: Array.isArray(product.notes)
      ? product.notes.filter(Boolean)
      : [],
    image: resolveImageUrl(product.image || ""),
    featured: Boolean(product.featured),
    bestSeller: Boolean(product.bestSeller),
    popularity: Number(product.popularity || 0),
  };
}

export function resolveImageUrl(imagePath) {
  if (!imagePath) {
    return "";
  }

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  if (imagePath.startsWith("/uploads/")) {
    return API_ORIGIN ? `${API_ORIGIN}${imagePath}` : imagePath;
  }

  return imagePath;
}

async function fetchJson(path, options = {}) {
  const candidates = import.meta.env.DEV
    ? Array.from(new Set([`${API_BASE_URL}${path}`, `/api${path}`]))
    : [`${API_BASE_URL}${path}`];

  let lastError = null;

  for (const url of candidates) {
    try {
      const response = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          ...(options.headers || {}),
        },
        ...options,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Une erreur est survenue.");
      }

      return data;
    } catch (error) {
      lastError = error;
    }
  }

  throw (
    lastError ||
    new Error("Impossible de contacter le backend des produits.")
  );
}

export async function listProducts() {
  try {
    const data = await fetchJson("/products");
    const products = Array.isArray(data.products) ? data.products : [];
    const normalized = products.map((p, i) => normalizeProduct(p, i));
    
    // Sync backend products into local storage to keep offline up to date
    if (normalized.length > 0) {
      saveLocalProducts(normalized);
    }
    return normalized;
  } catch (error) {
    console.warn("Backend unreachable. Loading products from localStorage cache.", error);
    return getLocalProducts().map((p, i) => normalizeProduct(p, i));
  }
}

export async function getSiteSettings() {
  try {
    const data = await fetchJson("/site-settings");
    return {
      heroImage: resolveImageUrl(data.settings?.heroImage || ""),
    };
  } catch (error) {
    console.warn("Backend site settings failed. Loading from localStorage.", error);
    const settings = getLocalSettings();
    return {
      heroImage: resolveImageUrl(settings.heroImage || ""),
    };
  }
}

export async function updateHeroImage(heroImage) {
  try {
    const data = await fetchJson("/site-settings/hero", {
      method: "PUT",
      body: JSON.stringify({ heroImage }),
    });
    return {
      heroImage: resolveImageUrl(data.settings?.heroImage || ""),
    };
  } catch (error) {
    console.warn("Backend update site settings failed. Updating in localStorage.", error);
    const settings = getLocalSettings();
    settings.heroImage = heroImage;
    saveLocalSettings(settings);
    return {
      heroImage: resolveImageUrl(heroImage),
    };
  }
}

function optionsWithAdminHeaders(adminToken) {
  return adminToken
    ? {
        Authorization: `Bearer ${adminToken}`,
      }
    : {};
}

export async function loginAdmin(credentials) {
  try {
    const data = await fetchJson("/admin/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    return data;
  } catch (error) {
    console.warn("Backend login failed. Falling back to local offline auth.", error);
    const username = String(credentials.username || "").trim().toLowerCase();
    const password = String(credentials.password || "").trim();
    if (username === "admin" && password === "admin123") {
      return {
        token: "mock-admin-token-12345",
        user: {
          id: "mock-admin-id",
          username: "admin",
          role: "admin"
        }
      };
    }
    throw new Error("Identifiants admin invalides (Mode hors-ligne).");
  }
}

export async function getDashboardSummary(adminToken) {
  try {
    if (adminToken === "mock-admin-token-12345") {
      throw new Error("Offline mode active.");
    }
    const data = await fetchJson("/admin/dashboard", {
      headers: optionsWithAdminHeaders(adminToken),
    });
    return data.summary;
  } catch (error) {
    console.warn("Backend dashboard summary failed. Generating local summary.", error);
    return getLocalDashboardSummary();
  }
}

export async function createProduct(payload, adminToken) {
  try {
    if (adminToken === "mock-admin-token-12345") {
      throw new Error("Offline mode active.");
    }
    const data = await fetchJson("/products", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: optionsWithAdminHeaders(adminToken),
    });
    return normalizeProduct(data.product);
  } catch (error) {
    console.warn("Backend createProduct failed. Creating locally in localStorage.", error);
    const products = getLocalProducts();
    const newProduct = {
      ...payload,
      id: `local-${Date.now()}`,
      _id: `local-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    saveLocalProducts(products);
    return normalizeProduct(newProduct);
  }
}

export async function updateProduct(id, payload, adminToken) {
  try {
    if (adminToken === "mock-admin-token-12345") {
      throw new Error("Offline mode active.");
    }
    const data = await fetchJson(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
      headers: optionsWithAdminHeaders(adminToken),
    });
    return normalizeProduct(data.product);
  } catch (error) {
    console.warn("Backend updateProduct failed. Updating locally in localStorage.", error);
    const products = getLocalProducts();
    const index = products.findIndex((p) => p.id === id || p._id === id);
    if (index === -1) {
      throw new Error("Produit introuvable localement.");
    }
    const updated = {
      ...products[index],
      ...payload,
      id: id,
      _id: id
    };
    products[index] = updated;
    saveLocalProducts(products);
    return normalizeProduct(updated);
  }
}

export async function deleteProduct(id, adminToken) {
  try {
    if (adminToken === "mock-admin-token-12345") {
      throw new Error("Offline mode active.");
    }
    return await fetchJson(`/products/${id}`, {
      method: "DELETE",
      headers: optionsWithAdminHeaders(adminToken),
    });
  } catch (error) {
    console.warn("Backend deleteProduct failed. Deleting locally in localStorage.", error);
    const products = getLocalProducts();
    const filtered = products.filter((p) => p.id !== id && p._id !== id);
    saveLocalProducts(filtered);
    return { success: true };
  }
}

export async function uploadProductImage(file, adminToken) {
  try {
    if (adminToken === "mock-admin-token-12345") {
      throw new Error("Offline mode active.");
    }
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(`${API_BASE_URL}/uploads`, {
      method: "POST",
      headers: optionsWithAdminHeaders(adminToken),
      body: formData,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || "Impossible d'envoyer l'image.");
    }

    return resolveImageUrl(data.imagePath || "");
  } catch (error) {
    console.warn("Backend upload failed. Simulating local file upload URL.", error);
    // Create a local blob URL so the user can preview the uploaded image immediately!
    const objectUrl = URL.createObjectURL(file);
    return objectUrl;
  }
}

// COD ORDER SUBMISSION WITH OFFLINE SUPPORT
export async function addOrder(payload) {
  try {
    const data = await fetchJson("/order", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    
    // Save locally too for offline order lists viewing in Admin Dashboard!
    const orders = getLocalOrders();
    orders.unshift({
      ...payload,
      id: `order-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "Nouvelle"
    });
    saveLocalOrders(orders);
    
    return data;
  } catch (error) {
    console.warn("Backend order submission failed. Saving to local storage fallback.", error);
    const orders = getLocalOrders();
    const newOrder = {
      ...payload,
      id: `order-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "Nouvelle"
    };
    orders.unshift(newOrder);
    saveLocalOrders(orders);
    return {
      success: true,
      message: "Commande enregistree localement avec succes (Mode hors-ligne)."
    };
  }
}

export function getOrdersListOffline() {
  return getLocalOrders();
}
