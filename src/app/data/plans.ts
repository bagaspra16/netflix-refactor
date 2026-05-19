export type PlanId = "mobile" | "basic" | "standard" | "premium";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  priceIDR: number;
  priceUSD: number;
  resolution: string;
  resolutionLabel: string;
  screens: number;
  downloads: number;
  ads: boolean;
  spatialAudio: boolean;
  profiles: number;
  popular?: boolean;
  accent: string;
};

export const PLANS: Plan[] = [
  {
    id: "mobile",
    name: "Mobile",
    tagline: "Watch on phone or tablet, anywhere.",
    priceIDR: 54000,
    priceUSD: 3.49,
    resolution: "480p",
    resolutionLabel: "Good",
    screens: 1,
    downloads: 1,
    ads: false,
    spatialAudio: false,
    profiles: 1,
    accent: "from-sky-500/30 to-blue-600/10",
  },
  {
    id: "basic",
    name: "Basic",
    tagline: "Stream on a single screen at HD-ready quality.",
    priceIDR: 65000,
    priceUSD: 4.99,
    resolution: "720p",
    resolutionLabel: "Better",
    screens: 1,
    downloads: 1,
    ads: false,
    spatialAudio: false,
    profiles: 2,
    accent: "from-emerald-500/30 to-green-600/10",
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Two screens, sharp Full HD, the everyday favorite.",
    priceIDR: 120000,
    priceUSD: 8.99,
    resolution: "1080p",
    resolutionLabel: "Great",
    screens: 2,
    downloads: 2,
    ads: false,
    spatialAudio: false,
    profiles: 5,
    popular: true,
    accent: "from-red-500/30 to-orange-500/10",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Four screens, 4K Ultra HD + HDR, spatial audio.",
    priceIDR: 186000,
    priceUSD: 13.99,
    resolution: "2160p",
    resolutionLabel: "Best (4K + HDR)",
    screens: 4,
    downloads: 6,
    ads: false,
    spatialAudio: true,
    profiles: 5,
    accent: "from-purple-500/30 to-fuchsia-600/10",
  },
];

export const PPN_RATE = 0.11; // 11% Indonesian VAT

export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export const formatUSD = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export const getPlan = (id: string | null | undefined): Plan =>
  PLANS.find((p) => p.id === id) ?? PLANS[2];
