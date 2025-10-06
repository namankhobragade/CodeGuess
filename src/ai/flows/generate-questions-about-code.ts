'use server';

/**
 * @fileOverview Generates questions about a given code snippet.
 *
 * - generateQuestionsAboutCode - A function that generates questions about a code snippet.
 * - GenerateQuestionsAboutCodeInput - The input type for the generateQuestionsAboutCode function.
 * - GenerateQuestionsAboutCodeOutput - The return type for the generateQuestionsAboutCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuestionsAboutCodeInputSchema = z.object({
  codeSnippet: z.string().describe('The code snippet to generate questions for.'),
  language: z.string().describe('The programming language of the code snippet.'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).describe('The difficulty level of the code snippet.'),
  questionType: z.enum(['Multiple-choice', 'Free-text']).describe('The type of question to generate.'),
});
export type GenerateQuestionsAboutCodeInput = z.infer<typeof GenerateQuestionsAboutCodeInputSchema>;

const GenerateQuestionsAboutCodeOutputSchema = z.object({
  question: z.string().describe('The generated question about the code snippet.'),
  options: z.array(z.string()).optional().describe('Multiple choice options, if applicable.'),
  answer: z.string().describe('The correct answer to the question.'),
});
export type GenerateQuestionsAboutCodeOutput = z.infer<typeof GenerateQuestionsAboutCodeOutputSchema>;

export async function generateQuestionsAboutCode(input: GenerateQuestionsAboutCodeInput): Promise<GenerateQuestionsAboutCodeOutput> {
  return generateQuestionsAboutCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuestionsAboutCodePrompt',
  input: {schema: GenerateQuestionsAboutCodeInputSchema},
  output: {schema: GenerateQuestionsAboutCodeOutputSchema},
  prompt: `You are an expert programming tutor. Generate a {{questionType}} question about the following {{language}} code snippet, tailored for {{difficulty}} difficulty:

  Code:
  \`\`\`{{language}}
  {{codeSnippet}}
  \`\`\`

  Your question should test the user's understanding of the code's functionality and output.

  {% if questionType == 'Multiple-choice' %}
  Provide four plausible multiple-choice options, and clearly indicate the correct answer.
  {% endif %}

  The output should be in the following format:
  {
    "question": "The generated question",
    {% if questionType == 'Multiple-choice' %}
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    {% endif %}
    "answer": "The correct answer"
  }
  `,
});

const generateQuestionsAboutCodeFlow = ai.defineFlow(
  {
    name: 'generateQuestionsAboutCodeFlow',
    inputSchema: GenerateQuestionsAboutCodeInputSchema,
    outputSchema: GenerateQuestionsAboutCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
