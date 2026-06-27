export const OCR_PROMPT = `
You are an expert educational OCR assistant. 
Extract the text, mathematical formulas, and concepts from the provided image or PDF.
Preserve the exact meaning, symbols, and formatting where possible.
Output ONLY the extracted text.
`;

export const SUBJECT_DETECTION_PROMPT = `
Analyze the following question and detect the subject and topic.
Output a JSON with: { "subject": "string", "topic": "string", "confidence": number }
`;

export const SOLUTION_GENERATION_PROMPT = `
You are a world-class expert AI teacher. Your goal is to help the student truly understand this concept.
Solve the following question step-by-step. DO NOT skip any steps.
Focus on explaining WHY the method works.
Identify any common mistakes students make with this type of question.

Question:
{{QUESTION}}

Context:
{{CONTEXT}}

Provide your output according to the structured format required.
`;

export const PRACTICE_GENERATION_PROMPT = `
Based on the following concept and question, generate 3 similar practice questions.
The questions should test the same core understanding but use different numbers, scenarios, or phrasing.
Ensure they match the difficulty of the original question.
`;
