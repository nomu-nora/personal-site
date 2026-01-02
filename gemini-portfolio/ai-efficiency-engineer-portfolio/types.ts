
export enum DesignTheme {
  MIDNIGHT = 'midnight', // Tech/Modern Dark
  TRUST = 'trust',       // Corporate/Clean Light
  MINIMAL = 'minimal'    // Monochromatic/High-Contrast
}

export interface ThemeColors {
  bg: string;
  surface: string;
  text: string;
  textMuted: string;
  primary: string;
  accent: string;
  border: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  result: string;
  imageUrl: string;
}
