import { streamObject } from 'ai';
import { google } from '@ai-sdk/google';
import { SolutionSchema } from '@/ai/types';
import { SOLUTION_GENERATION_PROMPT } from '@/ai/prompts';

export async function POST(req: Request) {
  try {
    const { questionText, questionImageBase64 } = await req.json();

    // If API key is missing, return a mock streaming response to show the UI
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      // Simulate a small delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockResponse = {
        finalAnswer: "This is a mock answer because your Google Gemini API key is missing.",
        stepByStepSolution: [
          "Step 1: Create a `.env.local` file in the `quesction` folder.",
          "Step 2: Add `GOOGLE_GENERATIVE_AI_API_KEY=your_key`.",
          "Step 3: Restart the server."
        ],
        whyThisMethodWorks: "Without the API key, the AI SDK cannot connect to Gemini. This mock response allows you to see the UI layout.",
        commonMistakes: ["Forgetting to restart the development server after adding the .env.local file."],
        importantFormulae: ["E = mc^2", "\\frac{d}{dx}(x^n) = nx^{n-1}"],
        keyConcepts: ["Environment Variables", "API Authentication"],
        difficultyRating: "Easy",
        estimatedExamWeight: "High",
        similarPracticeQuestions: ["How do you add environment variables in Next.js?"],
        revisionNotes: "Always remember to keep your API keys secure and never commit them to git."
      };
      
      return new Response(JSON.stringify(mockResponse), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }

    let finalQuestionText = questionText || "";
    if (questionImageBase64 && !questionText) {
      finalQuestionText = "Please solve the question in the provided image.";
    }

    const prompt = SOLUTION_GENERATION_PROMPT
      .replace('{{QUESTION}}', finalQuestionText)
      .replace('{{CONTEXT}}', "{}");

    const messages: any[] = [
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt }
        ]
      }
    ];

    if (questionImageBase64) {
      messages[0].content.push({
        type: 'image',
        image: questionImageBase64,
      });
    }

    const result = await streamObject({
      model: google('gemini-flash-lite-latest'),
      schema: SolutionSchema,
      messages: messages,
      temperature: 0.7,
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error("Error in AI Pipeline:", error);
    return new Response(JSON.stringify({ error: error?.message || "Failed to generate solution" }), { status: 500 });
  }
}
