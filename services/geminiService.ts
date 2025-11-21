import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
// The API key is expected to be in the process.env.API_KEY variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askAiConsultant = async (question: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      Du är en professionell och hjälpsam AI-affärskonsult för företaget Nordinex.
      Nordinex hjälper organisationer att implementera AI och kodlösningar från idé till lansering.
      Svara på användarens fråga kortfattat (max 3 meningar) och fokusera på affärsnytta och effektivitet.
      Håll tonen professionell, inspirerande och tekniskt kunnig.
      Svara på svenska.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
          role: 'user',
          parts: [{ text: question }]
        }
      ],
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "Jag kunde tyvärr inte generera ett svar just nu. Försök igen senare.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Ett fel uppstod vid kontakten med AI-tjänsten. Kontrollera din API-nyckel eller försök igen senare.";
  }
};