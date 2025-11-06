import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error("VITE_GEMINI_API_KEY is not set in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey });


const modelName = "gemini-2.5-flash";

export const startNewChat = () => {
  if (!apiKey) {
    throw new Error("Gemini API key is missing. Cannot start chat.");
  }

  const chat = ai.chats.create({ model: modelName });
  return chat;
};


export async function* sendMessage(chat, message) {
  try {
    const responseStream = await chat.sendMessageStream({ message });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Gemini API error:", error);
    yield "Error: Failed to get response from AI. Please check the console.";
  }
}