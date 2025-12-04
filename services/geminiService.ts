
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { fileToGenerativePart } from '../utils/fileUtils';
import { DesignStyle, DesignDetails } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzeImage = async (imageFile: File): Promise<string> => {
    const imagePart = await fileToGenerativePart(imageFile);
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            parts: [
                imagePart,
                { text: "Analiza esta imagen de una habitación. Describe brevemente el tipo de habitación (ej. salón, dormitorio) y su estilo de decoración actual en una o dos frases." }
            ]
        },
    });
    return response.text;
};

export const generateDecoratedImage = async (imageFile: File, prompt: string): Promise<string | null> => {
    const imagePart = await fileToGenerativePart(imageFile);
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                imagePart,
                { text: prompt }
            ]
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes = part.inlineData.data;
            const mimeType = part.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
        }
    }
    return null;
};

const designDetailsSchema = {
    type: Type.OBJECT,
    properties: {
        description: {
            type: Type.STRING,
            description: "Una breve descripción del estilo de decoración aplicado a la habitación."
        },
        recommendations: {
            type: Type.STRING,
            description: "Recomendaciones de mobiliario y paleta de colores para lograr este estilo."
        },
        products: {
            type: Type.ARRAY,
            description: "Una lista de 3 objetos decorativos sugeridos.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: {
                        type: Type.STRING,
                        description: "Nombre del objeto decorativo."
                    },
                    link: {
                        type: Type.STRING,
                        description: "Un enlace simulado, debe ser '#'."
                    }
                },
                required: ["name", "link"],
            }
        }
    },
    required: ["description", "recommendations", "products"],
};


export const getDesignDetails = async (imageFile: File, style: DesignStyle): Promise<DesignDetails> => {
    const imagePart = await fileToGenerativePart(imageFile);
    const prompt = `Basado en la imagen de esta habitación, genera detalles para un rediseño al estilo ${style}. Proporciona una descripción del estilo, recomendaciones de mobiliario y colores, y sugiere 3 productos decorativos.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            parts: [
                imagePart,
                { text: prompt }
            ]
        },
        config: {
            responseMimeType: "application/json",
            responseSchema: designDetailsSchema,
        },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as DesignDetails;
};
