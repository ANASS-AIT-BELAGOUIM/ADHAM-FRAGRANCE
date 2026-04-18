const API_ORIGIN =
  import.meta.env.VITE_API_ORIGIN ||
  (import.meta.env.DEV ? "http://localhost:4000" : "");
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (API_ORIGIN ? `${API_ORIGIN}/api` : "/api");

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
  const data = await fetchJson("/products");
  const products = Array.isArray(data.products) ? data.products : [];

  return products.map(normalizeProduct);
}

export async function getSiteSettings() {
  const data = await fetchJson("/site-settings");
  return {
    heroImage: resolveImageUrl(data.settings?.heroImage || ""),
  };
}

export async function updateHeroImage(heroImage) {
  const data = await fetchJson("/site-settings/hero", {
    method: "PUT",
    body: JSON.stringify({ heroImage }),
  });

  return {
    heroImage: resolveImageUrl(data.settings?.heroImage || ""),
  };
}

function optionsWithAdminHeaders(adminToken) {
  return adminToken
    ? {
        Authorization: `Bearer ${adminToken}`,
      }
    : {};
}

export async function loginAdmin(credentials) {
  const data = await fetchJson("/admin/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

  return data;
}

export async function getDashboardSummary(adminToken) {
  const data = await fetchJson("/admin/dashboard", {
    headers: optionsWithAdminHeaders(adminToken),
  });
  return data.summary;
}

export async function createProduct(payload, adminToken) {
  const data = await fetchJson("/products", {
    method: "POST",
    body: JSON.stringify(payload),
    headers: optionsWithAdminHeaders(adminToken),
  });

  return normalizeProduct(data.product);
}

export async function updateProduct(id, payload, adminToken) {
  const data = await fetchJson(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
    headers: optionsWithAdminHeaders(adminToken),
  });

  return normalizeProduct(data.product);
}

export async function deleteProduct(id, adminToken) {
  return fetchJson(`/products/${id}`, {
    method: "DELETE",
    headers: optionsWithAdminHeaders(adminToken),
  });
}

export async function uploadProductImage(file, adminToken) {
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
}
