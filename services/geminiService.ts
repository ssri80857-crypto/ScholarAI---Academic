
import { GoogleGenAI } from "@google/genai";
import { ContentType, AcademicLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface GenerationResult {
  text: string;
  sources?: { uri: string; title: string }[];
}

export const generateStudyContent = async (
  prompt: string, 
  type: ContentType, 
  subject: string,
  level: AcademicLevel,
  onStream?: (chunk: string) => void
): Promise<GenerationResult> => {
  // Use pro model for everything to support search grounding and high-quality output
  const modelName = 'gemini-3-pro-preview';
  
  const baseInstructions = level === 'school' 
    ? "You are a supportive high school tutor. Use clear, accessible language, follow standard K-12 curriculum standards, and use relatable examples. ALWAYS use Google Search to find the absolute latest information, including current events from today, recent curriculum changes, and real-time data."
    : "You are a university professor and researcher. Use advanced academic terminology, cite theoretical frameworks, and provide depth suitable for higher education. MANDATORY: Use Google Search to find the most recent research papers (published within the last few months), current industry trends, and real-time academic breakthroughs. Prioritize information from 2024, 2025, and 2026.";

  const typeInstructions = {
    note: "Create concise, bullet-pointed study notes. Focus on key definitions, core formulas, and essential concepts for exam preparation.",
    'concept-note': "Generate 'Short Detailed Notes'. High information density. Use bold headers, concise bullet points, markdown tables for comparisons, and a 'Core Essence' summary at the top. Focus on precision and current facts.",
    summary: "Summarize the content into a clear, high-level overview. Highlight core themes and pivotal takeaways.",
    explanation: "Provide a detailed deep-dive. Use logical progression, academic analogies, and address complex nuances or common misconceptions. Use search to verify the latest findings.",
    project: "Assist with a structured project/assignment plan. Outline a methodology, suggest research avenues, and provide a formal academic framework. Search for contemporary case studies.",
    'question-paper': "Generate a professional academic question paper. Distribute marks across MCQs, Short Answers, and Long Answers. Ensure the total marks sum correctly. Use search to include current real-world application questions."
  };

  const fullPrompt = `${baseInstructions} \n\nTask: ${typeInstructions[type]} \n\nAcademic Context: ${level.toUpperCase()} LEVEL \nSubject: ${subject}\nTopic/Content: ${prompt}`;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: fullPrompt,
      config: {
        temperature: level === 'school' ? 0.4 : 0.7,
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || "";
    const sources: { uri: string; title: string }[] = [];
    
    // Extract grounding chunks if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
      groundingChunks.forEach((chunk: any) => {
        if (chunk.web && chunk.web.uri) {
          sources.push({
            uri: chunk.web.uri,
            title: chunk.web.title || chunk.web.uri
          });
        }
      });
    }

    if (onStream) onStream(text);
    
    return {
      text,
      sources: sources.length > 0 ? sources : undefined
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
