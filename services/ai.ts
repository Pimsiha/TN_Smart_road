
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const predictRoadMetrics = async (roadData: any) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this road infrastructure data and predict capacity (vehicles/hour) and current condition (0-100): ${JSON.stringify(roadData)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          predictedCapacity: { type: Type.NUMBER },
          predictedCondition: { type: Type.NUMBER },
          reasoning: { type: Type.STRING }
        },
        required: ["predictedCapacity", "predictedCondition", "reasoning"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const analyzeDamageSeverity = async (imageBase64: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: imageBase64 } },
        { text: 'Analyze the road damage in this image. Predict the severity (Low, Medium, High) and provide a brief description for maintenance crews.' }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          severity: { type: Type.STRING, description: "Low, Medium, or High" },
          description: { type: Type.STRING },
          priorityScore: { type: Type.NUMBER, description: "1-10 priority for repair" }
        },
        required: ["severity", "description", "priorityScore"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const getSignalPrediction = async (roadId: string, hour: number) => {
  // Simulating time-based signal patterns
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Predict traffic signal timings and congestion for road ID ${roadId} at hour ${hour} in Tamil Nadu.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          congestion: { type: Type.NUMBER },
          avgGreenTime: { type: Type.NUMBER },
          avgRedTime: { type: Type.NUMBER },
          recommendation: { type: Type.STRING }
        },
        required: ["congestion", "avgGreenTime", "avgRedTime", "recommendation"]
      }
    }
  });
  return JSON.parse(response.text);
};
