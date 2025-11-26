import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { JOURNALIST_SYSTEM_PROMPT } from './prompts';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface ArticleData {
  headline: string;
  subheadline: string;
  lead: string;
  body: string;
  editorNotes?: string;
}

export interface InputData {
  rawData: string;
  inventions: string;
}

export const generateNewsArticle = async (input: InputData): Promise<ArticleData> => {
  const userPrompt = `
  Por favor, escreva uma matéria jornalística com base nestas informações brutas.
  
  --- INFORMAÇÕES BRUTAS (Dados, Aspas, Contexto, Multimídia) ---
  ${input.rawData}
  
  --- INSTRUÇÕES DE CRIAÇÃO/INVENÇÃO ---
  O usuário autorizou você a INVENTAR ou PREENCHER LACUNAS apenas sobre os seguintes pontos (se estiver vazio, atenha-se estritamente aos fatos acima):
  ${input.inventions}
  
  Lembre-se das regras do Estadão e Arlete Salvador. Seja conciso.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: JOURNALIST_SYSTEM_PROMPT,
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No content generated");
    
    return JSON.parse(text) as ArticleData;
  } catch (error) {
    console.error("Error generating article:", error);
    throw error;
  }
};

export const refineArticleWithEditor = async (
  currentArticle: ArticleData, 
  instruction: string,
  history: string[]
): Promise<{ article: ArticleData; reply: string }> => {
  
  const userPrompt = `
  MATÉRIA ATUAL:
  Título: ${currentArticle.headline}
  Linha-fina: ${currentArticle.subheadline}
  Texto: ${currentArticle.lead}\n${currentArticle.body}

  PEDIDO DO REPÓRTER: "${instruction}"

  HISTÓRICO DA CONVERSA:
  ${history.join('\n')}

  Gere um JSON com a chave "article" contendo a matéria atualizada e a chave "reply" contendo sua resposta como editor explicando as mudanças.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: JOURNALIST_SYSTEM_PROMPT + "\nAlém disso, você deve atuar como um editor mentor.",
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No content generated");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Error refining article:", error);
    throw error;
  }
};