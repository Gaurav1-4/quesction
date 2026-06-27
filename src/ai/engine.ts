import { streamObject } from 'ai';
import { google } from '@ai-sdk/google';
import { SolutionSchema, AIRequestContext } from './types';
import { SOLUTION_GENERATION_PROMPT } from './prompts';

export class AIEngine {
  private getModel(modelName: string = 'gemini-1.5-pro-latest') {
    // Currently defaults to Google Gemini as requested, but can be abstracted easily
    return google(modelName);
  }

  public async generateSolutionStream(questionText: string, context?: AIRequestContext) {
    const prompt = SOLUTION_GENERATION_PROMPT
      .replace('{{QUESTION}}', questionText)
      .replace('{{CONTEXT}}', JSON.stringify(context || {}));

    const result = await streamObject({
      model: this.getModel(),
      schema: SolutionSchema,
      prompt: prompt,
      temperature: 0.7,
    });

    return result.partialObjectStream;
  }
}

// Instantiate a singleton engine for easy usage
export const aiEngine = new AIEngine();
