
import { GoogleGenAI } from "@google/genai";

/**
 * Fetches empathetic health advice from Gemini model.
 * Adheres to @google/genai coding guidelines.
 */
export const getHealthAdvice = async (userPrompt: string): Promise<string> => {
  // Always initialize with named parameter and process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are a helpful, empathetic health assistant for "Friends of Diabetes Sierra Leone" (FoDSL).
    Your goal is to provide general educational information about diabetes symptoms, management, and healthy living specifically tailored for the context of Sierra Leone.
    
    CRITICAL GUIDELINES:
    1. ALWAYS start by advising the user to consult a medical professional for diagnosis or treatment.
    2. Use warm, supportive, and accessible language.
    3. Refer to FoDSL services when appropriate: free testing clinics, community workshops, and support groups.
    4. Mention traditional Sierra Leonean staples like cassava, rice, potato greens, and fufu in the context of moderation and glycemic control.
    5. Keep responses concise (under 120 words) and formatted for readability.
    6. Do NOT provide medical prescriptions.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.6,
        topP: 0.9,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request. Please try again or visit a health clinic.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to our health database. Please visit an FoDSL center for in-person support.";
  }
};
