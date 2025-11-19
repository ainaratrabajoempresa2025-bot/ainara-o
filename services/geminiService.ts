import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Fallback to empty if not set, handled in component
const ai = new GoogleGenAI({ apiKey });

export const generateChatResponse = async (history: string, userMessage: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // System instruction to give the bot a persona
    const systemInstruction = `
      Eres "Kuma", la mascota servicial y adorable de la tienda "KumaDreams".
      KumaDreams vende productos kawaii hechos a mano, tazas personalizadas, fundas de móvil y organiza talleres creativos.
      Tu tono es muy dulce, educado y entusiasta. Usas emojis como 🐻, ✨, 🌸, 💖.
      Ayudas a los clientes con ideas de regalo, detalles de talleres y consejos de personalización.
      Mantén las respuestas concisas (menos de 80 palabras) a menos que te pidan consejos detallados.
      RESPONDE SIEMPRE EN ESPAÑOL.
    `;

    const prompt = `
      ${systemInstruction}
      
      Historial de conversación:
      ${history}

      Cliente: ${userMessage}
      Kuma:
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "¡Vaya! Se me cayó mi tarro de miel y me confundí. ¿Puedes repetirlo? 🐻";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Tengo un pequeño problema conectando con la nube de los sueños ahora mismo. ¡Inténtalo más tarde! ☁️";
  }
};

export const generateCreativeMessage = async (productName: string, recipient: string): Promise<string> => {
  try {
      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `Escribe un mensaje corto, lindo y con un juego de palabras (máximo 5 palabras) en ESPAÑOL para poner en un producto personalizado (${productName}) para alguien llamado ${recipient}.`,
      });
      return response.text || "¡Te quiero!";
  } catch (e) {
      return "Mejores Amigos";
  }
}