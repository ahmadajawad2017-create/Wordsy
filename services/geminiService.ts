
import { GoogleGenAI, Type } from "@google/genai";
import { WordData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const lookupWord = async (word: string): Promise<WordData> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Provide detailed academic information for the English word or phrase: "${word}".`,
    config: {
      systemInstruction: "You are an expert English lexicographer helping university students. Provide definitions that are clear but suitable for an academic context. Provide two example sentences: one at CEFR A2 level (Elementary) and one at CEFR B1 level (Intermediate). Return ONLY structured JSON. Do not include emojis or conversational text.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING },
          partOfSpeech: { type: Type.STRING },
          definition: { type: Type.STRING },
          exampleSentenceA2: { type: Type.STRING, description: "Example sentence at A2 level" },
          exampleSentenceB1: { type: Type.STRING, description: "Example sentence at B1 level" },
          synonyms: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "2-4 common synonyms"
          },
          pronunciationIPA_US: { type: Type.STRING, description: "IPA transcription for US English" },
          pronunciationIPA_UK: { type: Type.STRING, description: "IPA transcription for UK English" },
          pronunciationSimpleUS: { type: Type.STRING, description: "Simple phonetic spelling for US English" },
          pronunciationSimpleUK: { type: Type.STRING, description: "Simple phonetic spelling for UK English" },
        },
        required: [
          "word", "partOfSpeech", "definition", "exampleSentenceA2", "exampleSentenceB1", 
          "synonyms", "pronunciationIPA_US", "pronunciationIPA_UK",
          "pronunciationSimpleUS", "pronunciationSimpleUK"
        ]
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to get word data from AI");
  }

  return JSON.parse(response.text.trim()) as WordData;
};

export const generateIllustration = async (word: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `A clean, professional, academic-style educational illustration representing the English word: "${word}". Style: minimalistic, professional, 2D vector-like, clear lighting, neutral tones, no text in the image.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
  if (part?.inlineData) {
    return `data:image/png;base64,${part.inlineData.data}`;
  }
  
  throw new Error("Failed to generate illustration");
};
