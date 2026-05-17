// server/services/llmService.js

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function callLLM(
  systemPrompt,
  history,
  userMessage
) {
  try {
    const response =
      await client.chat.completions.create({
        model: 'gpt-4o-mini',
        temperature: 0.3,
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          ...history,
          {
            role: 'user',
            content: userMessage,
          },
        ],
      });

    const text =
      response.choices[0].message.content;

    const cleaned = text
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    return JSON.parse(cleaned);
  } catch (error) {
    console.error(
      'OpenAI Error:',
      error.message
    );
    throw error;
  }
}