export type Category = "impact" | "brand" | "culture";

export interface Film {
  id: string;
  title: string;
  client: string;
  note?: string;
  category: Category;
}

export const CATEGORY_LABEL: Record<Category, string> = {
  impact: "Public health & impact",
  brand: "Brand films",
  culture: "Culture & entertainment",
};

export const FILMS: Film[] = [
  { id: "vidya-screening", title: "Vidya Balan Goes for Cancer Screening", client: "Sanjeevani", category: "impact" },
  { id: "retakes", title: "Life Mein Hamesha Retakes Nahi Milte", client: "Sanjeevani", category: "impact" },
  { id: "dlf", title: "Wedding Tales", client: "DLF Mall of India", category: "brand" },
  { id: "samsung", title: "Galaxy J Series", client: "Samsung", note: "with Shahid Kapoor", category: "brand" },
  { id: "zindaginama", title: "Zindaginama", client: "Sony LIV", category: "culture" },
  { id: "hindustani", title: "Hindustani Way", client: "A. R. Rahman × Ananya Birla", category: "culture" },
  { id: "isuzu", title: "Your Success Multiplier", client: "ISUZU D-MAX", category: "brand" },
  { id: "raymond", title: "Custom Tailoring", client: "Raymond", category: "brand" },
  { id: "hornbill", title: "Hornbill", client: "Hornbill Festival", category: "culture" },
  { id: "fitness", title: "Can Fitness Alone Prevent Cancer?", client: "Sanjeevani", category: "impact" },
  { id: "blenders-pride", title: "Wendell Rodricks - Blender's Pride Magical Nights", client: "Blender's Pride", category: "culture" },
];

export const REEL_ORDER = ["fitness", "retakes", "dlf", "samsung", "zindaginama", "hindustani", "isuzu", "raymond", "hornbill"];
export const SEGMENT = 6;

const BASE = import.meta.env.BASE_URL;
export const media = (p: string) => `${BASE}media/${p}`;
export const poster = (id: string) => media(`${id === "vidya-screening" ? "vidya-screening-alternate" : id}.jpg`);
export const filmSrc = (id: string) => `/api/media/${id}.mp4`;
export const byId = (id: string) => FILMS.find((f) => f.id === id)!;
