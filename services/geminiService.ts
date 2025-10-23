
import { GoogleGenAI, Type } from "@google/genai";
import type { SymptomAnalysis, MedicineInfo } from '../types';

// FIX: Initialize GoogleGenAI client.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSymptoms = async (symptoms: string): Promise<SymptomAnalysis> => {
  // FIX: Use Gemini API to analyze symptoms.
  if (!symptoms || symptoms.trim().length < 5) {
      return {
          causes: ["Insufficient information provided."],
          recommendation: "Please provide more details about your symptoms for a more accurate analysis."
      }
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the following symptoms and provide probable causes and a recommendation. Do not include any disclaimer, just the JSON object. Symptoms: ${symptoms}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            causes: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING
              },
              description: 'A list of probable causes for the symptoms.'
            },
            recommendation: {
              type: Type.STRING,
              description: 'A recommendation for the user, including advice to see a doctor but without an explicit "Disclaimer" heading.'
            }
          },
          required: ['causes', 'recommendation']
        }
      }
    });
  
    const jsonStr = response.text.trim();
    const result = JSON.parse(jsonStr);
    return result as SymptomAnalysis;

  } catch (e) {
    console.error("Failed to analyze symptoms with Gemini:", e);
    return {
        causes: ["Analysis Error"],
        recommendation: "There was an issue analyzing your symptoms with the AI. Please try again or consult a healthcare professional directly."
    };
  }
};

export const checkMedicine = async (medicine: string): Promise<MedicineInfo> => {
    // FIX: Use Gemini API to check medicine.
    if (!medicine || medicine.trim().length === 0) {
        return {
            safety: "Please enter a medicine name.",
            dosage: "N/A",
            substitutes: [],
            insights: "Provide a medicine name to get information."
        }
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Provide information for the medicine: ${medicine}. Include safety, dosage, common substitutes, and AI insights.`,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  safety: {
                    type: Type.STRING,
                    description: 'Safety information about the medicine.'
                  },
                  dosage: {
                    type: Type.STRING,
                    description: 'Recommended dosage information.'
                  },
                  substitutes: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.STRING
                    },
                    description: 'A list of common substitutes or alternative brand names.'
                  },
                  insights: {
                    type: Type.STRING,
                    description: 'General AI-powered insights and advice about the medicine.'
                  }
                },
                required: ['safety', 'dosage', 'substitutes', 'insights']
              }
            }
        });
        
        const jsonStr = response.text.trim();
        const result = JSON.parse(jsonStr);
        return result as MedicineInfo;
    } catch(e) {
        console.error("Failed to check medicine with Gemini:", e);
        return {
            safety: "Could not retrieve information for this medicine.",
            dosage: "N/A",
            substitutes: [],
            insights: "An error occurred while fetching details. Please ensure the medicine name is correct and try again."
        }
    }
}
