import { GoogleGenAI } from "@google/genai";

export const askFitnessCoach = async (question: string, context: string): Promise<string> => {
  try {
    // Initialize Gemini Client inside the function to ensure process.env.API_KEY is available
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = "gemini-2.5-flash";
    const systemInstruction = `You are an expert fitness trainer and nutritionist. 
    Your client is a female, 170cm, 55kg, lean build. 
    She trains 4 times a week (3 strength with light weights/bodyweight, 1 HIIT).
    Her goal is tone and functional strength, not bulk.
    Keep answers concise, encouraging, and scientifically accurate.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: `Context: ${context}\n\nUser Question: ${question}`,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Error querying Gemini:", error);
    return "I'm having trouble connecting to the server. Please try again later.";
  }
};