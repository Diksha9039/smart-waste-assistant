
export enum WasteCategory {
  WET = "Wet Waste (Green Bin)",
  DRY = "Dry Waste (Blue Bin)",
  RECYCLABLE = "Recyclable (Blue Bin/Scrap Dealer)",
  E_WASTE = "E-Waste (Authorized Collectors)",
  HAZARDOUS = "Hazardous (Black/Red Bin)",
  BIOMEDICAL = "Biomedical (Yellow/Red Bag)",
  UNCLEAR = "Unclear / Clarification Required"
}

export type Language = 'en' | 'hi';

export interface WasteAnalysis {
  category: WasteCategory;
  confidence: number;
  reasoning: string;
  disposalMethod: string[];
  dos: string[];
  donts: string[];
  ecoTip: string;
  ecoScore: number; // 1-10
  nearbyDropOff: string;
  clarificationQuestion?: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  itemName: string;
  category: WasteCategory;
  analysis: WasteAnalysis;
  imageUrl?: string;
}
