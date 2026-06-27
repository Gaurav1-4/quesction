import { z } from 'zod';

// ==========================================
// 1. Response Formatter Schema (Consistent 11-point structure)
// ==========================================
export const SolutionSchema = z.object({
  finalAnswer: z.string().describe("The final, concise answer to the question"),
  stepByStepSolution: z.array(z.string()).describe("Detailed step-by-step breakdown of the solution"),
  whyThisMethodWorks: z.string().describe("Explanation of why this approach was chosen and the underlying logic"),
  alternativeMethod: z.string().optional().describe("An alternative way to solve the problem, if applicable"),
  commonMistakes: z.array(z.string()).describe("Common pitfalls or mistakes students make with this type of question"),
  importantFormulae: z.array(z.string()).describe("Key formulae or theorems used in the solution"),
  keyConcepts: z.array(z.string()).describe("Core concepts tested in this question"),
  difficultyRating: z.enum(["Easy", "Medium", "Hard", "Challenge"]).describe("Difficulty level of the question"),
  estimatedExamWeight: z.string().describe("Estimated importance or weight of this topic in exams (e.g., 'High', 'Low', '2-3 marks')"),
  similarPracticeQuestions: z.array(z.string()).describe("3-5 similar practice questions to test understanding"),
  revisionNotes: z.string().describe("A short summary note for the student to revise this concept later")
});

export type SolutionResponse = z.infer<typeof SolutionSchema>;

// ==========================================
// 2. Provider Layer Interfaces
// ==========================================
export type AIModelProvider = 'gemini' | 'openai' | 'claude' | 'groq' | 'ollama';

export interface AIProviderConfig {
  provider: AIModelProvider;
  model: string;
  temperature?: number;
}

export interface AIRequestContext {
  questionImageBase64?: string;
  questionText?: string;
  subjectContext?: string;
  previousMistakes?: string[];
}
