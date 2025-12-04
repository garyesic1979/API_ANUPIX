
export enum DesignStyle {
  Moderno = 'Moderno',
  Nordico = 'Nórdico',
  Clasico = 'Clásico',
}

export interface ProductRecommendation {
  name: string;
  link: string;
}

export interface DesignDetails {
  description: string;
  recommendations: string;
  products: ProductRecommendation[];
}

export interface GeneratedDesign {
  style: DesignStyle;
  imageUrl: string;
  details: DesignDetails;
  prompt: string;
}
