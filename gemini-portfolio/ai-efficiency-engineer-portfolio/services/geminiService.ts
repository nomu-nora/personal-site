
import { GoogleGenAI, Type } from "@google/genai";

export const getAIAssessment = async (businessInfo: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `あなたは中小企業の業務効率化を専門とするAIコンサルタントです。
      以下の悩みを持つユーザーに対し、どのようなAIツールを開発すべきか、簡潔かつ魅力的に1つ提案してください。
      
      ユーザーの悩み: ${businessInfo}
      
      回答は以下のJSON形式で返してください。
      {
        "toolName": "ツール名",
        "benefit": "期待される効果",
        "description": "具体的な解決策（200文字以内）"
      }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            toolName: { type: Type.STRING },
            benefit: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["toolName", "benefit", "description"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};
