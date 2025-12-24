
export enum TextAlignment {
  LEFT = 'left',
  CENTER = 'center',
  RIGHT = 'right'
}

export enum PaperSize {
  A4 = 'A4',
  A5 = 'A5'
}

export interface TextLayer {
  id: string;
  content: string;
  x: number; // percentage
  y: number; // percentage
  fontSize: number;
  color: string;
  fontFamily: string;
  fontWeight: string;
  italic: boolean;
  alignment: TextAlignment;
  // Metadata cho trộn thư
  mappingColumnIndex?: number;
}

export interface ImageLayer {
  id: string;
  url: string;
  x: number; // percentage
  y: number; // percentage
  scale: number; // 0.1 to 3.0
  opacity: number;
}

export interface CertificateTemplate {
  id: string;
  name: string;
  imageUrl: string;
  defaultLayers: TextLayer[];
}

export interface BatchRecord {
  id: string;
  data: string[];
}
