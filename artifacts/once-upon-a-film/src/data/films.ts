export type Category = "impact" | "brand" | "culture" | "docu";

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
  docu: "Docu & Web Series",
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
  { id: "hornbill", title: "Hornbill", client: "Hornbill Festival", category: "docu" },
  { id: "fitness", title: "Can Fitness Alone Prevent Cancer?", client: "Sanjeevani", category: "impact" },
  { id: "blenders-pride", title: "Wendell Rodricks - Blender's Pride Magical Nights", client: "Blender's Pride", category: "culture" },
  { id: "tata-tigor", title: "Tata Tigor", client: "Tata Motors", category: "brand" },
  { id: "idee-eyewear", title: "Alia & Varun in IDEE Eyewear!", client: "IDEE Eyewear", category: "brand" },
  { id: "spykar-women", title: "Women’s Collection", client: "Spykar", category: "brand" },
  { id: "cinthol-summer-fresh", title: "The Summer Fresh Range", client: "Cinthol", note: "Lime & Cool", category: "brand" },
  { id: "syska-led", title: "LED Lights", client: "Syska", note: "featuring Irrfan Khan", category: "brand" },
  { id: "yepme-watches", title: "Analog-Digital Watches", client: "Yepme", category: "brand" },
  { id: "rock-it", title: "rock.it", client: "rock.it", category: "brand" },
  { id: "zee-sargam", title: "ZEE Sargam Promo", client: "ZEE", category: "culture" },
  { id: "when-im-alone", title: "When I’m Alone", client: "Ananya Birla", category: "culture" },
  { id: "lovesutra", title: "Love Sutra", client: "Kantipur Cinemas", category: "docu" },
  { id: "changemakers", title: "The Changemakers", client: "Z by HP", note: "featuring photographer Jody MacDonald", category: "docu" },
];

export const REEL_ORDER = ["fitness", "retakes", "dlf", "samsung", "zindaginama", "hindustani", "isuzu", "raymond", "hornbill"];
export const SEGMENT = 6;

const BASE = import.meta.env.BASE_URL;
export const media = (p: string) => `${BASE}media/${p}`;
export const poster = (id: string) => media(`${id === "vidya-screening" ? "vidya-screening-alternate" : id}.jpg`);
// Public, existing Blob files: direct CDN playback, no API proxy or transcoding.
const VIDEO_BASE = "https://65rlajcf9uidkqj1.public.blob.vercel-storage.com/ouaf";
export const filmSrc = (id: string) => `${VIDEO_BASE}/${encodeURIComponent(id)}.mp4`;
export const byId = (id: string) => FILMS.find((f) => f.id === id)!;
