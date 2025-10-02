export type Variant = 'heroWide' | 'heroTall' | 'casualWide';

export interface GenerateVariantsInput {
  photo: string; // URL or data URI
  variants: Variant[];
}

export type GenerateVariantsResult = Record<Variant, string>; // variant -> URL

