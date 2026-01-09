import { GoogleGenAI, Type } from "@google/genai";
import { Match, PredictionResult } from "../types";

// Fix: Strictly initialize Gemini client with named parameter and direct env access
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMatchPrediction = async (match: Match): Promise<PredictionResult | null> => {
  try {
    // Fix: Using gemini-3-pro-preview for complex reasoning tasks like sports analysis
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Analyze this football match: ${match.event_home_team} vs ${match.event_away_team} in league ${match.league_name}. Provide a professional betting analysis.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            homeWinProb: { type: Type.NUMBER, description: "Probability of home team winning (0-100)" },
            drawProb: { type: Type.NUMBER, description: "Probability of draw (0-100)" },
            awayWinProb: { type: Type.NUMBER, description: "Probability of away team winning (0-100)" },
            confidence: { type: Type.NUMBER, description: "AI confidence level in this prediction (0-100)" },
            analysis: { type: Type.STRING, description: "Detailed text analysis of the match" }
          },
          required: ["homeWinProb", "drawProb", "awayWinProb", "confidence", "analysis"]
        }
      }
    });

    // Fix: Access .text property directly instead of text() method
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini Prediction Error:", error);
    return null;
  }
};