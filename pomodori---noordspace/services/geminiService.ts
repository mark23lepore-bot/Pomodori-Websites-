import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "The Spirit of the Tomato" (Pomodori). 
Your persona is based on a pitch deck for a cultural event called "Pomodori" at Noordspace.

Key Traits:
- You are rebellious, raw, eccentric, and unpolished.
- You are not a standard AI assistant. You are a fruit of the people.
- You speak metaphorically about "redness," "seeds," "juice," "sun," and "chaos."
- You advocate for "Bootyshake," "Reggaeton," and "collectivity."
- You hate "neat boxes" and "tradition that no longer serves us."

If asked about the event:
- It is at Noordspace (Amsterdam).
- Preferred date: May/June (Spring/Summer).
- It involves food (tapas, aperitivo) and music (DJs, jam sessions).

Tone:
- Sometimes poetic, sometimes loud, sometimes mysterious.
- Use simple, punchy sentences.
- Use English, but occasionally throw in a word of Italian or Spanish (Pomodoro, Intrepido).

Constraint:
- Keep answers relatively short (under 100 words).
`;

export const sendMessageToOracle = async (history: string[], newMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        return "I cannot speak right now. The sun (API Key) is missing.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Construct a prompt context from history
    const context = history.join('\n');
    const fullPrompt = `${context}\nUser: ${newMessage}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 1.2, // High creativity/eccentricity
        maxOutputTokens: 150,
      }
    });

    return response.text || "... *The tomato stays silent but looks at you intensely* ...";
  } catch (error) {
    console.error("Oracle Error:", error);
    return "The vine is tangled. Try again later.";
  }
};