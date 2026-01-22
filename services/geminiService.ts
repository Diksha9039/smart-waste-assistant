
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { WasteAnalysis, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    category: { type: Type.STRING },
    confidence: { type: Type.NUMBER },
    reasoning: { type: Type.STRING },
    disposalMethod: { type: Type.ARRAY, items: { type: Type.STRING } },
    dos: { type: Type.ARRAY, items: { type: Type.STRING } },
    donts: { type: Type.ARRAY, items: { type: Type.STRING } },
    ecoTip: { type: Type.STRING },
    ecoScore: { type: Type.NUMBER },
    nearbyDropOff: { type: Type.STRING },
    clarificationQuestion: { type: Type.STRING },
  },
  required: ["category", "confidence", "reasoning", "disposalMethod", "dos", "donts", "ecoTip", "ecoScore", "nearbyDropOff"],
};

export const analyzeWaste = async (
  input: string | { data: string; mimeType: string },
  lang: Language = 'en'
): Promise<WasteAnalysis> => {
  const model = "gemini-3-flash-preview";
  
  const contentParts = typeof input === 'string' 
    ? [{ text: `Item: ${input}. Respond in ${lang}.` }]
    : [
        { inlineData: input },
        { text: `Analyze this image for waste segregation in India. Respond in ${lang}.` }
      ];

  const result = await ai.models.generateContent({
    model,
    contents: [{ parts: contentParts }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION(lang),
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    },
  });

  return JSON.parse(result.text || "{}") as WasteAnalysis;
};
