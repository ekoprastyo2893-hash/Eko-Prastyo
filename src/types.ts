export type Language = 'id' | 'en';

export type Incoterm = 'FOB' | 'CIF';

export type ProductCategory = 'all' | 'gourmet' | 'extraction' | 'derivative';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface VanillaProduct {
  id: string;
  sku: string;
  category: Exclude<ProductCategory, 'all'>;
  species: string;
  name: LocalizedText;
  gradeLabel: LocalizedText;
  origin: string;
  podLength: string;
  moisture: string;
  vanillin: string;
  beansPerKg: string;
  moqKg: number;
  fobPriceUsd: number;
  cifPriceUsd: number;
  aromaNotes: LocalizedText;
  packaging: LocalizedText;
  hsCode: string;
  image?: string;
  imageAlt?: LocalizedText;
  labProfile: {
    moistureMethod: string;
    vanillinMethod: string;
    totalPlateCount: string;
    yeastMold: string;
    salmonella: string;
    shelfLife: LocalizedText;
  };
}

export interface OriginRegion {
  id: string;
  regionName: string;
  province: string;
  cooperative: string;
  farmerCount: number;
  elevation: string;
  species: string;
  harvestWindow: LocalizedText;
  annualCapacityKg: number;
  aromaProfile: LocalizedText;
  story: LocalizedText;
  readyLotCode: string;
}

export interface TraceLot {
  code: string;
  region: string;
  cooperative: string;
  species: string;
  grade: string;
  harvestDate: string;
  curingDurationDays: number;
  vanillinPercent: string;
  moisturePercent: string;
  availableKg: number;
  labRef: string;
  status: LocalizedText;
}

export interface QuoteItem {
  productId: string;
  quantityKg: number;
  isSample?: boolean;
}

export interface CompanyMilestone {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
  metric: LocalizedText;
}

export interface LeadershipMember {
  id: string;
  initials: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  focus: LocalizedText;
}

export interface ExportCorridor {
  id: string;
  region: LocalizedText;
  ports: string;
  sharePercent: string;
  leadTime: LocalizedText;
  clients: LocalizedText;
}

export interface ClientTestimonial {
  id: string;
  quote: LocalizedText;
  author: string;
  role: LocalizedText;
  company: string;
  outcome: LocalizedText;
}

