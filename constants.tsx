
import React from 'react';
import { 
  Leaf, 
  Trash2, 
  Recycle, 
  Cpu, 
  AlertTriangle, 
  Activity,
  HelpCircle
} from 'lucide-react';
import { WasteCategory } from './types';

export const CATEGORY_COLORS: Record<WasteCategory, string> = {
  [WasteCategory.WET]: "bg-green-500 text-white border-green-600 shadow-green-200/50",
  [WasteCategory.DRY]: "bg-blue-500 text-white border-blue-600 shadow-blue-200/50",
  [WasteCategory.RECYCLABLE]: "bg-cyan-500 text-white border-cyan-600 shadow-cyan-200/50",
  [WasteCategory.E_WASTE]: "bg-purple-600 text-white border-purple-700 shadow-purple-200/50",
  [WasteCategory.HAZARDOUS]: "bg-slate-900 text-white border-black shadow-slate-900/20",
  [WasteCategory.BIOMEDICAL]: "bg-red-600 text-white border-red-700 shadow-red-200/50",
  [WasteCategory.UNCLEAR]: "bg-yellow-400 text-black border-yellow-500 shadow-yellow-200/50"
};

export const CATEGORY_ICONS: Record<WasteCategory, React.ReactNode> = {
  [WasteCategory.WET]: <Leaf className="w-5 h-5" />,
  [WasteCategory.DRY]: <Trash2 className="w-5 h-5" />,
  [WasteCategory.RECYCLABLE]: <Recycle className="w-5 h-5" />,
  [WasteCategory.E_WASTE]: <Cpu className="w-5 h-5" />,
  [WasteCategory.HAZARDOUS]: <AlertTriangle className="w-5 h-5" />,
  [WasteCategory.BIOMEDICAL]: <Activity className="w-5 h-5" />,
  [WasteCategory.UNCLEAR]: <HelpCircle className="w-5 h-5" />
};

export const CATEGORY_IMAGES: Record<string, string> = {
  "Wet Waste": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
  "Dry Waste": "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&q=80&w=800",
  "Recyclable": "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=800",
  "E-Waste": "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800",
  "Hazardous": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
  "Biomedical": "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&q=80&w=800"
};

export const ECO_FACTS = [
  "India generates 62 million tonnes of waste annually.",
  "Composting wet waste at home can reduce your trash footprint by 50%.",
  "One recycled plastic bottle saves enough energy to power a light bulb for 3 hours.",
  "E-waste is the fastest-growing waste stream in India.",
  "Source segregation is key to India's Swachh Bharat Mission."
];

export const SYSTEM_INSTRUCTION = (lang: string) => `Act as an expert in Indian Waste Management and the Solid Waste Management (SWM) Rules 2016. 
Language: ${lang === 'hi' ? 'Hindi' : 'English'}.
Mention specific bin colors: Green (Wet), Blue (Dry), Black (Hazardous), Yellow (Biomedical). 

Return JSON:
- category: One of the 6 predefined types.
- confidence: 0-100.
- reasoning: Short explanation.
- disposalMethod: Array of 3-5 steps.
- dos/donts: Arrays.
- ecoTip: Sustainability tip.
- ecoScore: 1-10.
- nearbyDropOff: General suggestion (e.g. Authorized E-waste center).
- clarificationQuestion: If input is unclear.`;
