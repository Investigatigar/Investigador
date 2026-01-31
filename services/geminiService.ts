
import { GoogleGenAI } from "@google/genai";

// Fixed: Correct initialization using named parameters and direct access to API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCrimePatterns = async (province: string, category: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analise padrões de crimes de ${category} na província de ${province}, Angola. 
      Considere o contexto da Lei 11/17 (Lei sobre o Combate à Criminalidade Informática). 
      Forneça recomendações de investigação forense baseadas em OSINT e análise de dispositivos móveis.
      Responda em Português de Angola de forma técnica e formal.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Erro ao analisar padrões:", error);
    return "Não foi possível gerar a inteligência forense no momento.";
  }
};

export const correlateOSINTData = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Atue como um analista de inteligência do SIC (Angola). 
      Analise os seguintes dados brutos de fontes abertas sobre: "${query}". 
      Identifique conexões potenciais com burlas por multicaixa ou redes criminosas em Luanda.
      Estruture a resposta com: Resumo, Conexões, Nível de Risco e Próximos Passos Legais.`,
    });
    return response.text;
  } catch (error) {
    console.error("Erro na correlação OSINT:", error);
    return "Erro ao processar dados OSINT.";
  }
};
