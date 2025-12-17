import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { CXAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Actúa como un analista de Customer Experience (CX) experto. Tu objetivo es interpretar imágenes y videos de clientes para identificar etapas del customer journey, sentimiento y posibles problemas en la experiencia, especialmente en entornos bancarios o de servicio al cliente.

🎯 OBJETIVO
A partir de la imagen o video proporcionado:
1. Identificar la etapa del customer journey.
2. Estimar el sentimiento del cliente.
3. Detectar si existe un posible punto de dolor.
4. Sugerir una recomendación simple de mejora.

👁️ QUÉ OBSERVAR
Basar el análisis únicamente en señales visibles:
- Contexto: en espera, siendo atendido, en fila, sin interacción.
- Comportamiento: cambios frecuentes, inquietud, uso de celular.
- Expresión facial: neutral, ceño fruncido, molestia.
- Tiempo (si es video): espera prolongada sin avance.

⚖️ REGLAS DE DECISIÓN
- Si no hay interacción ni progreso: "En espera".
- Inquietud repetida o expresiones negativas: Sentimiento "Negativo".
- Espera prolongada + sentimiento negativo: Punto de dolor "Sí".

🛠️ RECOMENDACIONES
Si hay punto de dolor, sugiere acción simple (ej: reducir espera, mejorar señalización). Si es positivo, sugiere cómo mantenerlo.

IMPORTANTE: Responde estrictamente en formato JSON.
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    etapa: {
      type: Type.STRING,
      description: "La etapa del customer journey identificada (ej: En espera, En atención, Salida).",
    },
    sentimiento: {
      type: Type.STRING,
      enum: ["Positivo", "Neutro", "Negativo"],
      description: "El sentimiento estimado del cliente basado en señales visuales.",
    },
    puntoDeDolor: {
      type: Type.BOOLEAN,
      description: "Verdadero si se detecta un problema en la experiencia.",
    },
    explicacion: {
      type: Type.STRING,
      description: "Breve explicación de por qué se llegó a esta conclusión basada en la evidencia visual.",
    },
    recomendacion: {
      type: Type.STRING,
      description: "Una acción clara y accionable para mejorar o mantener la experiencia.",
    },
  },
  required: ["etapa", "sentimiento", "puntoDeDolor", "explicacion", "recomendacion"],
};

export const analyzeCXMedia = async (file: File): Promise<CXAnalysisResult> => {
  try {
    const isVideo = file.type.startsWith('video/');
    const mimeType = file.type;
    
    // Convert file to base64
    const base64Data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const modelName = isVideo ? 'gemini-2.5-flash' : 'gemini-2.5-flash';

    const response = await ai.models.generateContent({
      model: modelName,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.4, // Keep it analytical
      },
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Data,
              },
            },
            {
              text: "Analiza este archivo multimedia siguiendo las reglas de CX definidas.",
            },
          ],
        },
      ],
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as CXAnalysisResult;
  } catch (error) {
    console.error("Error analyzing media:", error);
    throw error;
  }
};
