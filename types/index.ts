export type Business = {
  name: string;
  logo: string;
  whatsapp: string;
  primaryColor: string;
  secondaryColor: string;
  heroTitle: string;
  heroSubtitle: string;
  location: string;
  tiktok?: string;
  instagram?: string;
  email?: string;
};

export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
};