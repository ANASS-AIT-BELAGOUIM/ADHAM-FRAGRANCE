import { useEffect, useMemo, useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import {
  createProduct,
  deleteProduct,
  getDashboardSummary,
  loginAdmin,
  listProducts,
  resolveImageUrl,
  updateProduct,
  uploadProductImage,
  getOrdersListOffline,
} from "@/lib/productApi";
import { formatPrice } from "@/lib/utils";

const emptyForm = {
  name: "",
  slug: "",
  category: "Mixte",
  shortDescription: "",
  longDescription: "",
  image: "",
  notes: "",
  featured: false,
  bestSeller: false,
  popularity: 80,
  sizes: [
    { label: "50 ml", price: 0 },
    { label: "100 ml", price: 0 },
  ],
};

function toSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toPayload(form) {
  const sizes = form.sizes
    .map((size) => ({
      label: String(size.label || "").trim(),
      price: Number(size.price || 0),
    }))
    .filter((size) => size.label && size.price > 0);

  return {
    name: form.name.trim(),
    slug: toSlug(form.slug || form.name),
    category: form.category,
    shortDescription: form.shortDescription.trim(),
    longDescription: form.longDescription.trim(),
    image: form.image.trim(),
    notes: form.notes
      .split(",")
      .map((note) => note.trim())
      .filter(Boolean),
    featured: form.featured,
    bestSeller: form.bestSeller,
    popularity: Number(form.popularity || 0),
    sizes,
  };
}

function toForm(product) {
  return {
    name: product.name,
    slug: product.slug,
    category: product.category,
    shortDescription: product.shortDescription,
    longDescription: product.longDescription,
    image: product.image || "",
    notes: product.notes.join(", "),
    featured: product.featured,
    bestSeller: product.bestSeller,
    popularity: product.popularity,
    sizes: product.sizes.map((size) => ({
      label: size.label,
      price: size.price,
    })),
  };
}

function SummaryCard({ label, value, hint }) {
  return (
    <article className="card-surface admin-stat-panel p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand-primary">
        {label}
      </p>
      <p className="mt-4 font-display text-5xl font-semibold text-brand-ink">
        {value}
      </p>
      <p className="mt-2 text-sm text-brand-ink/60">{hint}</p>
    </article>
  );
}

function validateForm(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Le nom du produit est obligatoire.";
  }

  if (!form.shortDescription.trim()) {
    errors.shortDescription = "La description courte est obligatoire.";
  }

  if (!form.longDescription.trim()) {
    errors.longDescription = "La description detaillee est obligatoire.";
  }

  if (!form.notes.trim()) {
    errors.notes = "Ajoutez au moins une note olfactive.";
  }

  const sizeRows = form.sizes.map((size) => {
    const entry = {};

    if (!String(size.label || "").trim()) {
      entry.label = "La taille est obligatoire.";
    }

    if (!(Number(size.price) > 0)) {
      entry.price = "Entrez un prix valide superieur a 0.";
    }

    return entry;
  });

  const hasValidSize = form.sizes.some(
    (size) => String(size.label || "").trim() && Number(size.price) > 0,
  );

  if (!hasValidSize) {
    errors.sizes = "Ajoutez au moins une taille avec un prix valide.";
  }

  if (sizeRows.some((entry) => Object.keys(entry).length > 0)) {
    errors.sizeRows = sizeRows;
  }

  return errors;
}

export default function AdminDashboardPage() {
  const { refreshProducts } = useProducts();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminToken, setAdminToken] = useState("");
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [summary, setSummary] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [removingId, setRemovingId] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [productSubmitMessage, setProductSubmitMessage] = useState("");
  const [productSubmitState, setProductSubmitState] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  async function loadDashboard() {
    try {
      setLoading(true);
      const [nextProducts, nextSummary] = await Promise.all([
        listProducts(),
        getDashboardSummary(adminToken),
      ]);

      setProducts(nextProducts);
      setSummary(nextSummary);

      let nextOrders = [];
      try {
        if (adminToken === "mock-admin-token-12345") {
          nextOrders = getOrdersListOffline();
        } else {
          const response = await fetch("/api/admin/orders", {
            headers: {
              "Authorization": `Bearer ${adminToken}`
            }
          });
          if (response.ok) {
            const data = await response.json();
            nextOrders = data.orders || [];
          } else {
            nextOrders = getOrdersListOffline();
          }
        }
      } catch (err) {
        nextOrders = getOrdersListOffline();
      }
      setOrders(nextOrders);
      setError("");
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Impossible de charger le dashboard admin.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    loadDashboard();
  }, [adminToken, isAuthenticated]);

  const categories = useMemo(() => {
    return ["Mixte", "Femme", "Homme"];
  }, []);

  const headlineStats = useMemo(() => {
    return [
      {
        label: "Parfums",
        value: summary?.productCount ?? products.length,
        hint: "Total des produits disponibles dans la boutique.",
      },
      {
        label: "Mises en avant",
        value:
          summary?.featuredCount ??
          products.filter((product) => product.featured).length,
        hint: "Produits affiches dans la selection signature.",
      },
      {
        label: "Best sellers",
        value:
          summary?.bestSellerCount ??
          products.filter((product) => product.bestSeller).length,
        hint: "Parfums signales comme les plus demandes.",
      },
      {
        label: "Categories",
        value: summary?.categoryCount ?? categories.length,
        hint: "Nombre de familles principales dans le catalogue.",
      },
    ];
  }, [categories.length, products, summary]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId("");
    setFieldErrors({});
  }

  function handleFieldChange(field, value) {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSizeChange(index, field, value) {
    setFieldErrors((current) => {
      const nextRows = Array.isArray(current.sizeRows)
        ? current.sizeRows.map((row) => ({ ...(row || {}) }))
        : [];

      if (!nextRows[index]) {
        nextRows[index] = {};
      }

      nextRows[index][field] = undefined;

      return {
        ...current,
        sizes: undefined,
        sizeRows: nextRows,
      };
    });

    setForm((current) => ({
      ...current,
      sizes: current.sizes.map((size, sizeIndex) =>
        sizeIndex === index ? { ...size, [field]: value } : size,
      ),
    }));
  }

  function addSizeRow() {
    setFieldErrors((current) => ({ ...current, sizes: undefined }));
    setForm((current) => ({
      ...current,
      sizes: [...current.sizes, { label: "", price: 0 }],
    }));
  }

  function removeSizeRow(index) {
    setFieldErrors((current) => ({
      ...current,
      sizeRows: Array.isArray(current.sizeRows)
        ? current.sizeRows.filter((_, sizeIndex) => sizeIndex !== index)
        : current.sizeRows,
    }));
    setForm((current) => ({
      ...current,
      sizes: current.sizes.filter((_, sizeIndex) => sizeIndex !== index),
    }));
  }

  function handleCredentialChange(field, value) {
    setCredentials((current) => ({ ...current, [field]: value }));
  }

  async function handleLogin(event) {
    event.preventDefault();

    try {
      const data = await loginAdmin({
        username: credentials.username,
        password: credentials.password,
      });

      setAdminToken(data.token || "");
      setIsAuthenticated(true);
      setAuthError("");
      return;
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Identifiants invalides.",
      );
    }
  }

  function handleLogout() {
    setIsAuthenticated(false);
    setAdminToken("");
    setCredentials({ username: "", password: "" });
    setAuthError("");
  }

  if (!isAuthenticated) {
    return (
      <section className="min-h-screen px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-md">
          <form className="card-surface p-6 sm:p-8" onSubmit={handleLogin}>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand-primary">
              Admin
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold text-brand-ink">
              Login
            </h1>
            <p className="mt-3 text-sm text-brand-ink/62">
              Connecte-toi pour acceder au dashboard admin.
            </p>

            <div className="mt-8 grid gap-4">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-brand-ink">
                  Username
                </span>
                <input
                  value={credentials.username}
                  onChange={(event) =>
                    handleCredentialChange("username", event.target.value)
                  }
                  className="input-luxury"
                  autoComplete="username"
                  required
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-brand-ink">
                  Password
                </span>
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(event) =>
                    handleCredentialChange("password", event.target.value)
                  }
                  className="input-luxury"
                  autoComplete="current-password"
                  required
                />
              </label>

              {authError ? (
                <div className="rounded-[1.4rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {authError}
                </div>
              ) : null}

              <button type="submit" className="button-primary">
                Se connecter
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setFeedback("");
    setError("");
    setProductSubmitMessage("");
    setProductSubmitState("");
    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setProductSubmitMessage(
        "Le formulaire contient des erreurs. Verifiez les champs en rouge.",
      );
      setProductSubmitState("error");
      setSaving(false);
      return;
    }

    setFieldErrors({});

    try {
      const payload = toPayload(form);

      if (editingId) {
        await updateProduct(editingId, payload, adminToken);
        setFeedback("Produit modifie avec succes.");
        setProductSubmitMessage("Tbadel produit بنجاح.");
      } else {
        await createProduct(payload, adminToken);
        setFeedback("Nouveau parfum ajoute avec succes.");
        setProductSubmitMessage("Tzad produit jdid f la base de donnees.");
      }
      setProductSubmitState("success");

      resetForm();
      await loadDashboard();
      await refreshProducts();
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Impossible d'enregistrer le produit.";
      setError(
        message,
      );
      setProductSubmitMessage(`Ma tzadch produit: ${message}`);
      setProductSubmitState("error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    setRemovingId(id);
    setFeedback("");
    setError("");

    try {
      await deleteProduct(id, adminToken);
      setFeedback("Produit supprime avec succes.");

      if (editingId === id) {
        resetForm();
      }

      await loadDashboard();
      await refreshProducts();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Impossible de supprimer le produit.",
      );
    } finally {
      setRemovingId("");
    }
  }

  async function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setImageUploading(true);
    setFeedback("");
    setError("");

    try {
      const imageUrl = await uploadProductImage(file, adminToken);
      handleFieldChange("image", imageUrl);
      setFeedback("Image envoyee avec succes.");
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Impossible d'envoyer l'image.",
      );
    } finally {
      setImageUploading(false);
      event.target.value = "";
    }
  }

  return (
    <section className="min-h-screen px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        {error ? (
          <div className="rounded-[1.8rem] border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        {feedback ? (
          <div className="rounded-[1.8rem] border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-700">
            {feedback}
          </div>
        ) : null}

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {headlineStats.map((stat) => (
            <SummaryCard key={stat.label} {...stat} />
          ))}
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.02fr_1.35fr]">
          <form className="card-surface p-6 sm:p-8" onSubmit={handleSubmit}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-brand-primary">
                  Produit
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-brand-ink">
                  {editingId ? "Modifier parfum" : "Ajouter parfum"}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                {editingId ? (
                  <button
                    type="button"
                    className="button-ghost"
                    onClick={resetForm}
                  >
                    Annuler
                  </button>
                ) : null}
                <button
                  type="button"
                  className="button-ghost"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-ink">Nom</span>
                  <input
                    value={form.name}
                    onChange={(event) => handleFieldChange("name", event.target.value)}
                    className={`input-luxury ${fieldErrors.name ? "!border-red-400 !bg-red-50/70" : ""}`}
                    placeholder="Ex: Desert Royal"
                    required
                  />
                  {fieldErrors.name ? (
                    <p className="text-sm text-red-700">{fieldErrors.name}</p>
                  ) : null}
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-ink">Slug</span>
                  <input
                    value={form.slug}
                    onChange={(event) => handleFieldChange("slug", event.target.value)}
                    className="input-luxury"
                    placeholder="desert-royal"
                  />
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-ink">
                    Categorie
                  </span>
                  <select
                    value={form.category}
                    onChange={(event) =>
                      handleFieldChange("category", event.target.value)
                    }
                    className="input-luxury"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-ink">
                    Popularite
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={form.popularity}
                    onChange={(event) =>
                      handleFieldChange("popularity", event.target.value)
                    }
                    className="input-luxury"
                  />
                </label>
              </div>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-brand-ink">
                  Description courte
                </span>
                <textarea
                  value={form.shortDescription}
                  onChange={(event) =>
                    handleFieldChange("shortDescription", event.target.value)
                  }
                  className={`input-luxury min-h-28 resize-y ${fieldErrors.shortDescription ? "!border-red-400 !bg-red-50/70" : ""}`}
                  required
                />
                {fieldErrors.shortDescription ? (
                  <p className="text-sm text-red-700">{fieldErrors.shortDescription}</p>
                ) : null}
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-brand-ink">
                  Description detaillee
                </span>
                <textarea
                  value={form.longDescription}
                  onChange={(event) =>
                    handleFieldChange("longDescription", event.target.value)
                  }
                  className={`input-luxury min-h-32 resize-y ${fieldErrors.longDescription ? "!border-red-400 !bg-red-50/70" : ""}`}
                  required
                />
                {fieldErrors.longDescription ? (
                  <p className="text-sm text-red-700">{fieldErrors.longDescription}</p>
                ) : null}
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-ink">
                    Notes olfactives
                  </span>
                  <input
                    value={form.notes}
                    onChange={(event) => handleFieldChange("notes", event.target.value)}
                    className={`input-luxury ${fieldErrors.notes ? "!border-red-400 !bg-red-50/70" : ""}`}
                    placeholder="Ambre, Vanille, Oud"
                    required
                  />
                  {fieldErrors.notes ? (
                    <p className="text-sm text-red-700">{fieldErrors.notes}</p>
                  ) : null}
                </label>

                <div className="space-y-3">
                  <span className="text-sm font-semibold text-brand-ink">
                    Image produit
                  </span>
                  <label className="flex cursor-pointer items-center justify-center rounded-[1.6rem] border border-dashed border-brand-primary/35 bg-white/32 px-4 py-5 text-center">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                    />
                    <span className="text-sm font-semibold text-brand-ink/72">
                      {imageUploading
                        ? "Upload en cours..."
                        : "Choisir image"}
                    </span>
                  </label>
                  <p className="text-xs text-brand-ink/55">
                    PNG, JPG, WEBP... max 5MB.
                  </p>
                </div>
              </div>

              {form.image ? (
                <div className="rounded-[2rem] border border-white/60 bg-white/32 p-4">
                  <p className="text-sm font-semibold text-brand-ink">
                    Apercu image
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <img
                      src={resolveImageUrl(form.image)}
                      alt={form.name || "Apercu produit"}
                      className="h-24 w-24 rounded-[1.4rem] object-cover"
                    />
                    <div className="space-y-2">
                      <p className="break-all text-xs text-brand-ink/55">
                        {form.image}
                      </p>
                      <button
                        type="button"
                        className="button-ghost"
                        onClick={() => handleFieldChange("image", "")}
                      >
                        Retirer image
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="rounded-[2rem] border border-white/60 bg-white/30 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-brand-ink">Tailles</p>
                    <p className="text-sm text-brand-ink/58">
                      Ajoute au moins une taille avec prix.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="button-ghost"
                    onClick={addSizeRow}
                  >
                    Ajouter taille
                  </button>
                </div>

                {fieldErrors.sizes ? (
                  <p className="mt-3 text-sm text-red-700">{fieldErrors.sizes}</p>
                ) : null}

                <div className="mt-4 space-y-3">
                  {form.sizes.map((size, index) => (
                    <div
                      key={`${index}-${size.label}`}
                      className="grid gap-3 md:grid-cols-[1fr_1fr_auto]"
                    >
                      <div className="space-y-2">
                        <input
                          value={size.label}
                          onChange={(event) =>
                            handleSizeChange(index, "label", event.target.value)
                          }
                          className={`input-luxury ${fieldErrors.sizeRows?.[index]?.label ? "!border-red-400 !bg-red-50/70" : ""}`}
                          placeholder="50 ml"
                        />
                        {fieldErrors.sizeRows?.[index]?.label ? (
                          <p className="text-sm text-red-700">
                            {fieldErrors.sizeRows[index].label}
                          </p>
                        ) : null}
                      </div>
                      <div className="space-y-2">
                        <input
                          type="number"
                          min="0"
                          value={size.price}
                          onChange={(event) =>
                            handleSizeChange(index, "price", event.target.value)
                          }
                          className={`input-luxury ${fieldErrors.sizeRows?.[index]?.price ? "!border-red-400 !bg-red-50/70" : ""}`}
                          placeholder="420"
                        />
                        {fieldErrors.sizeRows?.[index]?.price ? (
                          <p className="text-sm text-red-700">
                            {fieldErrors.sizeRows[index].price}
                          </p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        className="button-secondary"
                        onClick={() => removeSizeRow(index)}
                        disabled={form.sizes.length === 1}
                      >
                        Retirer
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex items-center gap-3 rounded-[1.6rem] border border-white/60 bg-white/30 px-4 py-4">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) =>
                      handleFieldChange("featured", event.target.checked)
                    }
                  />
                  <span className="text-sm font-semibold text-brand-ink">
                    Afficher en selection signature
                  </span>
                </label>

                <label className="flex items-center gap-3 rounded-[1.6rem] border border-white/60 bg-white/30 px-4 py-4">
                  <input
                    type="checkbox"
                    checked={form.bestSeller}
                    onChange={(event) =>
                      handleFieldChange("bestSeller", event.target.checked)
                    }
                  />
                  <span className="text-sm font-semibold text-brand-ink">
                    Marquer comme best seller
                  </span>
                </label>
              </div>

              <button type="submit" className="button-primary" disabled={saving}>
                {saving
                  ? "Enregistrement..."
                  : editingId
                    ? "Mettre a jour"
                    : "Ajouter le produit"}
              </button>

              {productSubmitMessage ? (
                <p
                  className={`text-sm font-medium ${
                    productSubmitState === "success"
                      ? "text-emerald-700"
                      : "text-red-700"
                  }`}
                >
                  {productSubmitMessage}
                </p>
              ) : null}
            </div>
          </form>

          <div className="card-surface p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-brand-primary">
                  Catalogue live
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-brand-ink">
                  Produits
                </h2>
              </div>
              <p className="text-sm text-brand-ink/58">
                {loading ? "Chargement..." : `${products.length} produit(s)`}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="rounded-[2rem] border border-white/60 bg-white/34 p-5 shadow-[0_18px_35px_rgba(28,22,8,0.05)]"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-3xl font-semibold text-brand-ink">
                          {product.name}
                        </h3>
                        <span className="glass-pill text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
                          {product.category}
                        </span>
                        {product.featured ? (
                          <span className="rounded-full bg-brand-secondary/25 px-3 py-1 text-xs font-semibold text-brand-ink">
                            Featured
                          </span>
                        ) : null}
                        {product.bestSeller ? (
                          <span className="rounded-full bg-brand-primary/15 px-3 py-1 text-xs font-semibold text-brand-ink">
                            Best seller
                          </span>
                        ) : null}
                      </div>
                      <p className="max-w-2xl text-sm leading-7 text-brand-ink/66">
                        {product.shortDescription}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {product.notes.map((note) => (
                          <span
                            key={note}
                            className="rounded-full border border-brand-line/75 bg-brand-cream/60 px-3 py-1 text-xs font-medium text-brand-ink/65"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 lg:min-w-52">
                      {product.image ? (
                        <img
                          src={resolveImageUrl(product.image)}
                          alt={product.name}
                          className="h-36 w-full rounded-[1.7rem] object-cover"
                        />
                      ) : null}
                      <div className="rounded-[1.6rem] border border-white/60 bg-white/35 px-4 py-4">
                        <p className="text-sm text-brand-ink/55">A partir de</p>
                        <p className="mt-2 font-display text-3xl font-semibold text-brand-primary">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          className="button-secondary flex-1"
                          onClick={() => {
                            setForm(toForm(product));
                            setEditingId(product.id);
                            setFeedback("");
                            setError("");
                          }}
                        >
                          Modifier
                        </button>
                        <button
                          type="button"
                          className="button-ghost flex-1"
                          onClick={() => handleDelete(product.id)}
                          disabled={removingId === product.id}
                        >
                          {removingId === product.id ? "Suppression..." : "Supprimer"}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Commandes Section */}
          <div className="card-surface p-6 sm:p-8 xl:col-span-2 mt-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-brand-primary">
                  Commandes clients
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-brand-ink">
                  Commandes Reçues
                </h2>
              </div>
              <p className="text-sm text-brand-ink/58">
                {orders.length} commande(s) au total
              </p>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-[2rem] border border-white/60 bg-white/34 p-10 text-center text-brand-ink/65 shadow-[0_18px_35px_rgba(28,22,8,0.05)]">
                Aucune commande enregistrée pour le moment.
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <article
                    key={order.id}
                    className="rounded-[2rem] border border-white/60 bg-white/34 p-6 shadow-[0_18px_35px_rgba(28,22,8,0.05)] flex flex-col md:flex-row md:items-start justify-between gap-6"
                  >
                    <div className="space-y-4 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-2xl font-semibold text-brand-ink">
                          {order.fullName}
                        </h3>
                        <span className="rounded-full bg-brand-primary/15 px-3 py-1 text-xs font-semibold text-brand-ink">
                          {order.status || "Nouvelle"}
                        </span>
                        <span className="text-xs text-brand-ink/50">
                          {new Date(order.createdAt).toLocaleString("fr-FR")}
                        </span>
                      </div>

                      <div className="grid gap-2 text-sm text-brand-ink/78">
                        <p>📞 <strong>Téléphone :</strong> {order.phone}</p>
                        <p>📍 <strong>Adresse :</strong> {order.address}, {order.city}</p>
                      </div>

                      <div className="space-y-2 border-t border-brand-line/70 pt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand-ink/50">Articles commandés :</p>
                        <div className="divide-y divide-brand-line/50">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between items-center py-2 text-sm">
                              <div>
                                <span className="font-semibold text-brand-ink">{item.perfume}</span>
                                <span className="text-xs text-brand-primary ml-2">({item.size})</span>
                              </div>
                              <div className="text-brand-ink/72">
                                {item.quantity} x {item.unitPrice} MAD = <span className="font-semibold">{item.totalPrice} MAD</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="md:text-right flex flex-col justify-between items-end gap-4 min-w-56 border-t md:border-t-0 border-brand-line/70 pt-4 md:pt-0">
                      <div className="rounded-[1.6rem] border border-white/60 bg-white/35 px-5 py-4 w-full md:w-auto text-center md:text-right">
                        <p className="text-xs text-brand-ink/55 uppercase tracking-wider">Montant Total</p>
                        <p className="mt-2 font-display text-3xl font-semibold text-brand-primary">
                          {order.totalPrice} MAD
                        </p>
                      </div>
                      <a
                        href={`https://wa.me/${order.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="button-primary bg-[#25D366] hover:bg-[#20bd59] hover:text-white w-full flex items-center justify-center gap-2"
                      >
                        Contacter sur WhatsApp
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
