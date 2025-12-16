import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty } from "../types";

// Initialize Gemini Client
// IMPORTANT: The API key is assumed to be available in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWordList = async (
  topic: string,
  count: number,
  difficulty: Difficulty
): Promise<string[]> => {
  try {
    const prompt = `Generate a list of exactly ${count} distinct English words related to the topic "${topic}". 
    The difficulty level should be ${difficulty}. 
    Ensure the words are suitable for a Hangman game (no spaces, hyphens, or special characters).
    Return ONLY a JSON array of uppercase strings.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
          },
        },
      },
    });

    if (response.text) {
      const words = JSON.parse(response.text);
      // Sanitize: uppercase, trim, remove non-letters just in case
      return words
        .map((w: string) => w.toUpperCase().replace(/[^A-Z]/g, ''))
        .filter((w: string) => w.length > 0)
        .slice(0, count);
    }
    
    throw new Error("No data returned from AI");
  } catch (error) {
    console.error("Error generating words:", error);
    // Fallback in case of critical failure to keep app usable
    return ["ERROR", "RETRY", "LATER", "GEMINI", "FAILED"];
  }
};
