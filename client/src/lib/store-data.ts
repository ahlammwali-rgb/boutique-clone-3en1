import type { OrderAttribution } from "@shared/checkout";
import { coatImages } from "./coat-images";
import { replaceAnnotatedAbayaPhotos } from "./abaya-gallery";

export type CategoryId = "mode" | "vestes" | "beaute" | "lentilles" | "extensions";

export type LandingTemplateId = "doudoune" | "extensions" | "abaya" | "coat" | "perruque" | "badil" | "pyjama" | "pyjama-hiver" | "petit-meche" | "sport" | "dahab" | "jupe" | "standard";

export type ProductVariantImage = {
  name: string;
  image: string;
  disabled?: boolean;
};

export type ProductLandingConfig = {
  heroHeadlineAr?: string;
  heroSubheadlineAr?: string;
  heroBadgeAr?: string;
  promoBannerAr?: string;
  ctaLabelAr?: string;
  offer1LabelAr?: string;
  offer2LabelAr?: string;
  colorSwatches?: Array<{ name: string; hex: string }>;
  sizes?: Array<{ label: string; hint?: string }>;
  trustItems?: Array<{ icon: string; label: string }>;
  reviews?: Array<{ author: string; city: string; rating: number; text: string }>;
  detailImages?: Array<{ image: string; captionAr?: string }>;
  aiGeneratedAt?: string;
  aiModel?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  storeId?: string;
  storeIds?: string[];
  category: CategoryId;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  packPrice?: number;
  landingTemplate?: LandingTemplateId;
  landingConfig?: ProductLandingConfig;
  variantImages?: ProductVariantImage[];
  badge?: string;
  description: string;
  details: string[];
  colors: string[];
  image: string;
  gallery?: string[];
  arName?: string;
  arCategoryLabel?: string;
  arDescription?: string;
  accent: string;
  stock: number;
};

export type CartLine = Product & { quantity: number };

import type { OrderHistoryEvent } from "@shared/checkout";

export type OrderStatus = "nouvelle" | "confirmee" | "annulee" | "reportee" | "ne_repond_pas" | "transferee";

export type Order = {
  id: string;
  dbId?: number;
  createdAt: string;
  storeId?: string;
  storeName?: string;
  customer: string;
  phone: string;
  product: string;
  quantity: number;
  total: number;
  wilaya: string;
  commune: string;
  address: string;
  note: string;
  productId?: string;
  color?: string;
  size?: string;
  delivery?: "home" | "office";
  carrier?: "ecom" | "ecotrack" | "zrexpress";
  status: OrderStatus;
  nrpLevel?: 1 | 2 | 3;
  postponedUntil?: string | null;
  postponedNote?: string;
  cancelReason?: string;
  assignedToId?: string;
  assignedToName?: string;
  confirmedById?: string;
  confirmedByName?: string;
  confirmedAt?: string;
  isDelivered?: boolean;
  deliveredAt?: string;
  returnReceived?: boolean;
  initialQuantity?: number;
  upsellById?: string;
  upsellByName?: string;
  callCount?: number;
  whatsappCount?: number;
  lastCalledAt?: string;
  lastCalledBy?: string;
  historyCount?: number;
  history?: OrderHistoryEvent[];
  attribution?: OrderAttribution;
  rouletteRound?: 1 | 2;
  previousAssignees?: string[];
  rouletteMovedAt?: string;
  lastNrpAt?: string;
  archived?: boolean;
  archivedAt?: string;
  archiveReason?: string;
};

export const heroImage = "/manus-storage/v-hero_de8d807e.jpg";
export const fashionImage = "/manus-storage/1000013293_30889d5d.jpg";
export const beautyImage = "/manus-storage/cat-beaute.jpg";
export const ensembleImage = "/manus-storage/doudoune-blue.jpg";
export const lensesImage = "/manus-storage/cat-lentilles.jpg";
export const extensionsImage = "/manus-storage/ext-vrait-1.jpg";
export const cosmeticsImage = "/manus-storage/cat-beaute.jpg";
export const modeCategoryImage = "/manus-storage/v-hero_de8d807e.jpg";
export const firstProductImage = "/manus-storage/black-hero_45977cd9.jpg";
export const firstProductFront = "/manus-storage/black-hero_45977cd9.jpg";
export const firstProductSide = "/manus-storage/black-collar_25ae4449.jpg";
export const firstProductDetail = "/manus-storage/black-buttons_7aff8a91.jpg";
export const firstProductBack = "/manus-storage/black-back_25e055ff.jpg";
export const firstProductStudio = "/manus-storage/black-man_fb37a47b.jpg";
export const darkHeroImage = "/manus-storage/1000013293_30889d5d.jpg";
export const emeraldAbayaFront = "/manus-storage/v-hero_de8d807e.jpg";
export const emeraldAbayaBack = "/manus-storage/v-t1_a8d96eaa.jpg";
export const emeraldAbayaDetail = "/manus-storage/v-t2_79ddb4ca.jpg";
export const emeraldAbayaSide = "/manus-storage/v-t3_94820277.jpg";
export const maquetteAbayaHero = "/manus-storage/v-hero_de8d807e.jpg";
export const maquetteAbayaT1 = "/manus-storage/v-t1_a8d96eaa.jpg";
export const maquetteAbayaT2 = "/manus-storage/v-t2_79ddb4ca.jpg";
export const maquetteAbayaT3 = "/manus-storage/v-t3_94820277.jpg";
export const maquetteAbayaT4 = "/manus-storage/v-t4_df9c43b8.jpg";
export const maquetteAbayaT5 = "/manus-storage/v-t5_c7412f43.jpg";

export const categories: { id: CategoryId; label: string; arLabel: string; kicker: string; color: string; image: string; count: string }[] = [
  { id: "mode", label: "Mode femme", arLabel: "أزياء نسائية", kicker: "Soft tailoring", color: "chick", image: modeCategoryImage, count: "12 looks" },
  { id: "vestes", label: "Vestes & ensembles", arLabel: "سترات وأطقم", kicker: "Power pieces", color: "lilac", image: ensembleImage, count: "8 pièces" },
  { id: "beaute", label: "Beauté", arLabel: "جمال", kicker: "Glow routine", color: "mint", image: cosmeticsImage, count: "16 essentiels" },
  { id: "lentilles", label: "Lentilles de couleur", arLabel: "عدسات ملونة", kicker: "Change de regard", color: "orange", image: lensesImage, count: "8 teintes" },
  { id: "extensions", label: "Extensions cheveux", arLabel: "وصلات شعر", kicker: "Extra volume", color: "rose", image: extensionsImage, count: "9 textures" },
];

export const products: Product[] = [];

export const wilayas = [
  "Alger", "Blida", "Boumerdès", "Oran", "Constantine", "Sétif", "Tizi Ouzou", "Béjaïa", "Tipaza", "Annaba", "Batna", "Biskra", "Chlef", "Djelfa", "Médéa", "Mostaganem", "Tlemcen", "Mascara", "Ouargla", "Bordj Bou Arréridj",
];

export const formatDZD = (value: number) => `${new Intl.NumberFormat("fr-DZ").format(value)} DA`;
export const getProduct = (slug: string) => {
  const normalizedSlug =
    slug === "extensions-cheveux" || slug === "extensions"
      ? "extensions-silk-wave"
      : slug;
  return (
    getCatalogProducts().find(product => product.slug === normalizedSlug) ??
    products.find(product => product.slug === normalizedSlug)
  );
};


export const CATALOG_STORAGE_KEY = "miss-sensuelle-catalog";

const EXTENSION_SHADE_ALIASES: Record<string, string> = {
  "نور بليلح غري": "أسود بالياج رمادي",
  "نور بليلج غري": "أسود بالياج رمادي",
  "بني عسلي": "شاتان فاتح",
};

export function normalizeExtensionShadeName(name: string): string {
  return EXTENSION_SHADE_ALIASES[name.trim()] ?? name;
}

function migrateExtensionShadeInProduct(product: Product): { product: Product; changed: boolean } {
  let changed = false;
  let nextColors = product.colors;
  if (Array.isArray(product.colors)) {
    const mapped = product.colors.map(c => normalizeExtensionShadeName(c));
    if (mapped.some((c, idx) => c !== product.colors[idx])) {
      nextColors = mapped;
      changed = true;
    }
  }
  let nextVariantImages = product.variantImages;
  if (Array.isArray(product.variantImages)) {
    const mapped = product.variantImages.map(v => ({
      ...v,
      name: normalizeExtensionShadeName(v.name),
    }));
    if (mapped.some((v, idx) => v.name !== product.variantImages?.[idx]?.name)) {
      nextVariantImages = mapped;
      changed = true;
    }
  }
  let nextLandingConfig = product.landingConfig;
  if (product.landingConfig?.colorSwatches) {
    const mappedSw = product.landingConfig.colorSwatches.map(sw => ({
      ...sw,
      name: normalizeExtensionShadeName(sw.name),
    }));
    if (mappedSw.some((sw, idx) => sw.name !== product.landingConfig?.colorSwatches?.[idx]?.name)) {
      nextLandingConfig = { ...product.landingConfig, colorSwatches: mappedSw };
      changed = true;
    }
  }
  if (!changed) return { product, changed: false };
  return {
    product: {
      ...product,
      colors: nextColors,
      ...(nextVariantImages ? { variantImages: nextVariantImages } : {}),
      ...(nextLandingConfig ? { landingConfig: nextLandingConfig } : {}),
    },
    changed: true,
  };
}

export function getCatalogProducts(): Product[] {
  if (typeof window === "undefined") return products;
  try {
    const saved = JSON.parse(localStorage.getItem(CATALOG_STORAGE_KEY) || "null") as Product[] | null;
    if (!Array.isArray(saved)) return products;
    // Migration additive : les catalogues déjà enregistrés avant l'ajout de l'Abaya
    // sont conservés, mais les nouveaux produits intégrés au code sont ajoutés une fois.
    let colorsChanged = false;
    const canonicalExtensions = products.find(p => p.id === "p-005")!;
    const normalized = saved.map(rawProduct => {
      const migrated = migrateExtensionShadeInProduct(rawProduct);
      if (migrated.changed) colorsChanged = true;
      const product = migrated.product;
      if (product.id === "p-001" && product.image === firstProductImage) {
        colorsChanged = true;
        return {
          ...product,
          name: product.name === "Blazer Lilac Dream" ? "Manteau Icon" : product.name,
          image: coatImages.black.hero,
          gallery: product.gallery?.[0] === firstProductImage ? products[0].gallery : product.gallery,
          colors: JSON.stringify(product.colors) === JSON.stringify(["Lilac", "Ivoire", "Bleu ciel"]) ? ["Noir", "Blanc"] : product.colors,
        };
      }
      if (product.id === "p-005" && (product.price === 9800 || product.price === 2700 || product.packPrice === 4500 || product.image === extensionsImage)) {
        colorsChanged = true;
        return {
          ...product,
          name: canonicalExtensions.name,
          price: canonicalExtensions.price,
          oldPrice: canonicalExtensions.oldPrice,
          packPrice: canonicalExtensions.packPrice,
          badge: canonicalExtensions.badge,
          description: canonicalExtensions.description,
          details: canonicalExtensions.details,
          colors: canonicalExtensions.colors,
          variantImages: canonicalExtensions.variantImages,
          image: canonicalExtensions.image,
          gallery: canonicalExtensions.gallery,
          arName: canonicalExtensions.arName,
          arCategoryLabel: canonicalExtensions.arCategoryLabel,
          arDescription: canonicalExtensions.arDescription,
          accent: canonicalExtensions.accent,
          stock: Math.max(product.stock || 0, canonicalExtensions.stock),
        };
      }
      if (product.id === "p-012") {
        const canonicalPetitMeche = products.find(item => item.id === "p-012");
        const hasLegacyGallery = (product.gallery ?? []).includes("/images/petit-meche/02-petit-meche.jpg");
        const hasNewVariants =
          Array.isArray(product.variantImages) &&
          product.variantImages.some(v => v.image?.includes("/images/petit-meche/variants/"));
        if (canonicalPetitMeche && (!hasNewVariants || hasLegacyGallery)) {
          colorsChanged = true;
          return {
            ...product,
            details: canonicalPetitMeche.details,
            colors: canonicalPetitMeche.colors,
            variantImages: canonicalPetitMeche.variantImages,
            gallery: canonicalPetitMeche.gallery,
          };
        }
      }
      if (product.id === "p-013") {
        const canonicalSport = products.find(item => item.id === "p-013");
        if (
          canonicalSport &&
          (product.packPrice ||
            product.price === 7600 ||
            product.oldPrice !== 9000 ||
            product.name.includes("1+1") ||
            product.badge?.includes("1 offerte"))
        ) {
          colorsChanged = true;
          return { ...canonicalSport };
        }
      }
      if (product.id !== "p-007") return product;
      const colors = product.colors.filter(color => color.trim().toLowerCase() !== "bordeaux");
      const gallery = product.gallery ? replaceAnnotatedAbayaPhotos(product.gallery) : product.gallery;
      const galleryChanged = gallery?.some((image, index) => image !== product.gallery?.[index]) ?? false;
      const priceChanged = product.price === 9600;
      if (colors.length === product.colors.length && !galleryChanged && !priceChanged) return product;
      colorsChanged = true;
      return {
        ...product,
        colors,
        ...(galleryChanged ? { gallery } : {}),
        ...(priceChanged ? { price: 7500 } : {}),
      };
    });
    const savedIds = new Set(normalized.map(product => product.id));
    const missingBuiltIns: Product[] = [];
    if (missingBuiltIns.length || colorsChanged) {
      const migrated = [...normalized, ...missingBuiltIns];
      localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
    return normalized;
  } catch {
    return products;
  }
}

export function getProductVariantOptions(product: Product | undefined): ProductVariantImage[] {
  if (!product) return [{ name: "Noir", image: "" }];
  if (product.variantImages && product.variantImages.length > 0) {
    const active = product.variantImages.filter(v => !v.disabled);
    if (active.length > 0) {
      return active.map((v, idx) => ({
        name: v.name || product.colors?.[idx] || `اللون ${idx + 1}`,
        image: v.image || product.gallery?.[idx] || product.image || "",
      }));
    }
  }
  const isDoudoune = product.id === "p-008" || product.slug === "doudoune-hiver-luxe";
  if (isDoudoune) {
    const dCols = product.colors?.length ? product.colors : ["أزرق سماوي", "أبيض", "أسود"];
    const dImgs = [
      "/manus-storage/doudoune-blue.jpg",
      "/manus-storage/doudoune-white.jpg",
      "/manus-storage/doudoune-black.jpg",
    ];
    return dCols.map((c, idx) => ({
      name: c,
      image: product.gallery?.[idx] || dImgs[idx] || product.image,
    }));
  }
  const isExtensions =
    product.id === "p-005" ||
    product.slug === "extensions-silk-wave" ||
    product.slug === "extensions-cheveux";
  if (isExtensions) {
    return [
      { name: "أسود طبيعي", image: "/manus-storage/ext-m2-v1.jpg" },
      { name: "بني غامق", image: "/manus-storage/ext-m2-v2.jpg" },
      { name: "شاتان فاتح", image: "/manus-storage/ext-m2-v3.jpg" },
      { name: "شاتين روكس", image: "/manus-storage/ext-m2-v4.jpg" },
      { name: "أشقر فاتح", image: "/manus-storage/ext-m2-v5.jpg" },
      { name: "أسود بالياج رمادي", image: "/manus-storage/ext-m2-v6.jpg" },
    ];
  }
  if (product.colors && product.colors.length > 0) {
    return product.colors.map((c, idx) => ({
      name: c,
      image: product.gallery?.[idx] || product.image || "",
    }));
  }
  if (product.gallery && product.gallery.length > 0) {
    return product.gallery.map((img, idx) => ({
      name: `اللون ${idx + 1}`,
      image: img,
    }));
  }
  return [{ name: "Standard", image: product.image || "" }];
}

export function saveCatalogProducts(next: Product[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent("miss-sensuelle-catalog-updated"));
  void fetch("/api/checkout/catalog", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ products: next }),
  }).catch(() => {});
}

let catalogSyncStarted = false;
let catalogSyncCompleted = false;

export function isCatalogSyncDone(): boolean {
  return catalogSyncCompleted;
}

export function syncCatalogFromServer() {
  if (typeof window === "undefined") return;
  if (catalogSyncStarted) return;
  catalogSyncStarted = true;
  void fetch("/api/checkout/catalog")
    .then(r => (r.ok ? r.json() : null))
    .then((data: { products?: Product[] } | null) => {
      const serverProducts = data?.products;
      if (!Array.isArray(serverProducts) || serverProducts.length === 0) return;
      const localProducts = getCatalogProducts();
      const byId = new Map<string, Product>();
      for (const p of localProducts) {
        if (p && p.id) byId.set(p.id, p);
      }
      let changed = false;
      for (const rawSp of serverProducts) {
        if (!rawSp || !rawSp.id) continue;
        const sp = migrateExtensionShadeInProduct(rawSp).product;
        const existing = byId.get(sp.id);
        if (!existing || JSON.stringify(existing) !== JSON.stringify(sp)) {
          byId.set(sp.id, sp);
          changed = true;
        }
      }
      if (changed) {
        const merged = Array.from(byId.values());
        localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(merged));
        window.dispatchEvent(new CustomEvent("miss-sensuelle-catalog-updated"));
      }
    })
    .catch(() => {})
    .finally(() => {
      catalogSyncCompleted = true;
      window.dispatchEvent(new CustomEvent("miss-sensuelle-catalog-synced"));
    });
}

if (typeof window !== "undefined") {
  syncCatalogFromServer();
}

export function adjustProductStock(productIdentifier: string, delta: number): Product | null {
  if (typeof window === "undefined" || !productIdentifier) return null;
  const catalog = getCatalogProducts();
  const raw = productIdentifier.trim().toLowerCase();

  let targetIndex = catalog.findIndex(p => p.id.toLowerCase() === raw || p.slug.toLowerCase() === raw);
  if (targetIndex === -1) {
    targetIndex = catalog.findIndex(p => p.name.toLowerCase() === raw);
  }
  if (targetIndex === -1) {
    targetIndex = catalog.findIndex(p => raw.includes(p.name.toLowerCase()) || p.name.toLowerCase().includes(raw));
  }
  if (targetIndex === -1) {
    if (raw.includes("abaya")) targetIndex = catalog.findIndex(p => p.id === "p-007" || p.slug.includes("abaya"));
    else if (raw.includes("manteau") || raw.includes("blazer") || raw.includes("coat")) targetIndex = catalog.findIndex(p => p.id === "p-001" || p.slug.includes("blazer"));
  }

  if (targetIndex === -1) return null;
  const current = catalog[targetIndex];
  const newStock = Math.max(0, (current.stock || 0) + delta);
  const updatedProduct = { ...current, stock: newStock };
  const nextCatalog = [...catalog];
  nextCatalog[targetIndex] = updatedProduct;
  saveCatalogProducts(nextCatalog);
  return updatedProduct;
}
