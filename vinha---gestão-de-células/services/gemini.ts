
import { GoogleGenAI, Type } from "@google/genai";
import { Devotional } from "../types";

// Always use the process.env.API_KEY directly as required by guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async generateDailyDevotional(): Promise<Devotional> {
    const today = new Date().toLocaleDateString('pt-BR');
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ parts: [{ text: `Gere um devocional cristão para hoje (${today}) com um tom inspirador. Responda estritamente em JSON.` }] }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING },
              verse: { type: Type.STRING },
              reference: { type: Type.STRING },
              message: { type: Type.STRING },
              application: { type: Type.STRING },
              prayer: { type: Type.STRING },
            },
            required: ["date", "verse", "reference", "message", "application", "prayer"]
          }
        }
      });
      
      const text = response.text || '{}';
      return JSON.parse(text);
    } catch (error) {
      console.error("Error generating devotional:", error);
      // Fallback
      return {
        date: today,
        verse: "Eu sou a videira, vós, as varas; quem está em mim, e eu nele, este dá muito fruto; porque sem mim nada podeis fazer.",
        reference: "João 15:5",
        message: "Hoje lembramos que nossa força vem da conexão vital com Cristo.",
        application: "Mantenha o foco em Jesus durante todo o dia.",
        prayer: "Senhor, obrigado por ser meu sustento."
      };
    }
  },

  async askBiblicalQuestion(question: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ parts: [{ text: question }] }],
        config: {
          systemInstruction: "Você é um mentor cristão sábio, pastoral e profundamente conhecedor das Escrituras. Responda de forma bíblica, encorajadora e acolhedora, focada no crescimento espiritual do usuário. Seja direto mas profundo."
        }
      });
      return response.text || "Desculpe, não consegui processar sua dúvida agora.";
    } catch (error) {
      return "Ocorreu um erro ao buscar a resposta bíblica.";
    }
  }
};
