'use server';

/**
 * @fileOverview Provides hints for code-related questions based on the user's incorrect attempts.
 *
 * - provideHint - A function that generates a simplified code snippet or explanation as a hint.
 * - ProvideHintInput - The input type for the provideHint function.
 * - ProvideHintOutput - The return type for the provideHint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideHintInputSchema = z.object({
  codeSnippet: z.string().describe('The original code snippet for which the question was asked.'),
  question: z.string().describe('The question asked about the code snippet.'),
  incorrectAttempts: z
    .number()
    .describe('The number of incorrect attempts the user has made.'),
  difficultyLevel: z
    .enum(['Easy', 'Medium', 'Hard'])
    .describe('The difficulty level of the question.'),
});
export type ProvideHintInput = z.infer<typeof ProvideHintInputSchema>;

const ProvideHintOutputSchema = z.object({
  hint: z.string().describe('A simplified version of the code or an explanation as a hint.'),
});
export type ProvideHintOutput = z.infer<typeof ProvideHintOutputSchema>;

export async function provideHint(input: ProvideHintInput): Promise<ProvideHintOutput> {
  return provideHintFlow(input);
}

const provideHintPrompt = ai.definePrompt({
  name: 'provideHintPrompt',
  input: {schema: ProvideHintInputSchema},
  output: {schema: ProvideHintOutputSchema},
  prompt: `You are an AI assistant designed to provide hints for coding questions.

  Based on the number of incorrect attempts, difficulty level, code snippet, and the original question, provide a helpful hint to the user.

  If the number of incorrect attempts is low (1-2), provide a simplified explanation of the code.
  If the number of incorrect attempts is medium (3-4), provide a simplified version of the code snippet.
  If the number of incorrect attempts is high (5+), provide the correct answer or a very strong hint.

  Consider the difficulty level when creating hints. Easy questions should have simpler hints, while hard questions can have more complex hints.

  Difficulty Level: {{{difficultyLevel}}}
  Incorrect Attempts: {{{incorrectAttempts}}}
  Code Snippet: {{{codeSnippet}}}
  Question: {{{question}}}

  Hint:`,
});

const provideHintFlow = ai.defineFlow(
  {
    name: 'provideHintFlow',
    inputSchema: ProvideHintInputSchema,
    outputSchema: ProvideHintOutputSchema,
  },
  async input => {
    const {output} = await provideHintPrompt(input);
    return output!;
  }
);
