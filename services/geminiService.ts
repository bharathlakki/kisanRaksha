import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosisRequest, DiagnosisResult, DiagnosisData, PesticideDetails, WeatherData, Scheme, MarketPriceResult } from "../types";

// The API key is obtained exclusively from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const processDiagnosis = async (request: DiagnosisRequest): Promise<DiagnosisResult> => {
  const { cropName, symptoms, location, language, image } = request;

  const promptText = `
    You are an expert agricultural AI assistant (KisanRaksha) specialized in Indian crops.
    
    TASK:
    1. Identify the crop (if not provided) and the disease/pest from the user's description and photo.
    2. Provide a detailed diagnosis including symptoms and causes.
    3. List 2-3 chemical remedies available in India and 2-3 organic/natural remedies.
    4. Provide safety and preventative measures.

    USER INPUTS:
    - Language: ${language}
    - Crop: ${cropName || "Unknown - Identify from image"}
    - Symptoms: ${symptoms}
    - Location: ${location || "India"}

    JSON SCHEMA REQUIREMENTS:
    - Respond strictly in JSON format.
    - All text descriptions and instructions MUST be in ${language}.
  `;

  const parts: any[] = [{ text: promptText }];
  if (image) {
    const match = image.match(/^data:(.+);base64,(.+)$/);
    if (match) {
      parts.push({
        inlineData: { mimeType: match[1], data: match[2] }
      });
    }
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          issue_name: { type: Type.STRING },
          identified_crop: { type: Type.STRING },
          description: { type: Type.STRING },
          symptoms_list: { type: Type.ARRAY, items: { type: Type.STRING } },
          chemical_remedies: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                usage_instructions: { type: Type.STRING }
              }
            }
          },
          organic_remedies: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                usage_instructions: { type: Type.STRING }
              }
            }
          },
          safety_precautions: { type: Type.ARRAY, items: { type: Type.STRING } },
          preventative_measures: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["issue_name", "description", "chemical_remedies", "organic_remedies"]
      }
    }
  });

  const text = response.text || '{}';
  const data = JSON.parse(text) as DiagnosisData;
  return {
    data,
    images: image ? [image] : [],
    farmerName: request.farmerName
  };
};

export const getPesticideDetails = async (name: string, language: string): Promise<PesticideDetails> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Provide expert information about the pesticide or chemical "${name}" in ${language}. Include usage, safety, and target pests.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          type: { type: Type.STRING },
          description: { type: Type.STRING },
          target_pests: { type: Type.ARRAY, items: { type: Type.STRING } },
          target_crops: { type: Type.ARRAY, items: { type: Type.STRING } },
          dosage: { type: Type.STRING },
          application_method: { type: Type.STRING },
          safety_precautions: { type: Type.ARRAY, items: { type: Type.STRING } },
          pre_harvest_interval: { type: Type.STRING }
        }
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const getAgriWeather = async (location: string): Promise<WeatherData> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `What is the current farming weather in ${location}? Give temperature, humidity, and a crop care tip.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  const weatherText = response.text || '';
  const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.[0] as any;

  const jsonResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Convert this weather summary into JSON: ${weatherText}`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          location: { type: Type.STRING },
          temperature: { type: Type.STRING },
          condition: { type: Type.STRING },
          humidity: { type: Type.STRING },
          wind_speed: { type: Type.STRING },
          agricultural_tip: { type: Type.STRING }
        }
      }
    }
  });
  
  const data = JSON.parse(jsonResponse.text || '{}');
  return {
    ...data,
    sourceUrl: grounding?.web?.uri,
    sourceTitle: grounding?.web?.title
  };
};

export const getMarketPrices = async (crop: string, location: string, language: string): Promise<MarketPriceResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Get the latest Mandi (Market) prices for ${crop} in ${location}, India. Give a price range per quintal in ${language}.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  const chunk = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.[0] as any;
  return {
    text: response.text || "Market information is currently unavailable.",
    sourceUrl: chunk?.web?.uri,
    sourceTitle: chunk?.web?.title
  };
};

export const getGovernmentSchemes = async (state: string, language: string): Promise<Scheme[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `List 3 active government agricultural schemes for farmers in ${state}. Respond in ${language}.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            category: { type: Type.STRING },
            benefits: { type: Type.STRING },
            eligibility: { type: Type.STRING },
            application_process: { type: Type.STRING }
          }
        }
      }
    }
  });
  return JSON.parse(response.text || '[]');
};