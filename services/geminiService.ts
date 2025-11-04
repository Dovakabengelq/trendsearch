import { GoogleGenAI } from "@google/genai";
import { RealtimeTrend, Source } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getRealtimeTrends(): Promise<{ trends: RealtimeTrend[], sources: Source[] }> {
    const prompt = `Utilise l'outil de recherche Google pour trouver les 5 sujets de recherche les plus tendances DANS LE MONDE EN CE MOMENT. Analyse les résultats de recherche pour fournir des données précises et actuelles. Formate TOUTE ta réponse sous la forme d'un unique bloc de code JSON markdown. Le JSON doit être un tableau de 5 objets, où chaque objet représente une tendance et contient les clés suivantes :
1. "query": La requête de recherche exacte qui est tendance.
2. "reason": Une explication très brève (une seule phrase) de la raison pour laquelle ce sujet est tendance, basée sur les résultats de recherche.
3. "searchVolume": Une estimation du volume de recherche (par exemple, '+200K recherches', 'Plus de 1M de recherches'), déduite des titres des articles ou des informations disponibles.
4. "trendData": Un tableau de 24 entiers (allant de 0 à 100) qui simule l'intérêt de recherche au cours des dernières 24 heures. La courbe doit être réaliste pour un sujet d'actualité (par exemple, une montée rapide, un pic, puis une stabilisation ou une descente).

Ne fournis aucun texte ou explication en dehors du bloc de code JSON markdown.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: prompt,
            config: {
                tools: [{googleSearch: {}}],
            },
        });

        // Extract JSON from the markdown code block
        const jsonString = response.text.match(/```json\n([\s\S]*?)\n```/)?.[1];
        if (!jsonString) {
            throw new Error("Invalid response format from Gemini API. Expected a JSON code block.");
        }
        
        const trends = JSON.parse(jsonString) as RealtimeTrend[];

        const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
        const sources: Source[] = groundingMetadata?.groundingChunks
            ?.map(chunk => ({
                title: chunk.web?.title || '',
                uri: chunk.web?.uri || ''
            }))
            .filter(source => source.uri) ?? [];
        
        // Deduplicate sources based on URI
        const uniqueSources = Array.from(new Map(sources.map(s => [s.uri, s])).values());

        return { trends, sources: uniqueSources };

    } catch (error) {
        console.error("Gemini API call or parsing failed:", error);
        if (error instanceof SyntaxError) {
             throw new Error("Failed to parse JSON response from Gemini API.");
        }
        throw new Error("Failed to get a valid response from Gemini API.");
    }
}