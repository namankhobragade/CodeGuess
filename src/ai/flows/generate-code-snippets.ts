'use server';

/**
 * @fileOverview Generates random code snippets in a user-selected language and difficulty level.
 *
 * - generateCodeSnippet - A function that generates a code snippet.
 * - GenerateCodeSnippetInput - The input type for the generateCodeSnippet function.
 * - GenerateCodeSnippetOutput - The return type for the generateCodeSnippet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCodeSnippetInputSchema = z.object({
  language: z
    .string()
    .describe("The programming language for which to generate the code snippet."),
  difficulty: z
    .enum(['Easy', 'Medium', 'Hard'])
    .describe('The difficulty level of the code snippet.'),
});

export type GenerateCodeSnippetInput = z.infer<
  typeof GenerateCodeSnippetInputSchema
>;

const GenerateCodeSnippetOutputSchema = z.object({
  codeSnippet: z.string().describe('The generated code snippet.'),
  explanation: z.string().describe('Explanation of what the code snippet does'),
  question: z.string().describe('Question about the code snippet'),
});

export type GenerateCodeSnippetOutput = z.infer<
  typeof GenerateCodeSnippetOutputSchema
>;

export async function generateCodeSnippet(
  input: GenerateCodeSnippetInput
): Promise<GenerateCodeSnippetOutput> {
  return generateCodeSnippetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeSnippetPrompt',
  input: {schema: GenerateCodeSnippetInputSchema},
  output: {schema: GenerateCodeSnippetOutputSchema},
  prompt: `You are an expert code snippet generator, skilled in creating code snippets for various programming languages and difficulty levels.

  Generate a code snippet in the following language: {{{language}}}.
  The difficulty level should be: {{{difficulty}}}.

  The code snippet should be {{difficulty}} difficulty, testing the user's knowledge of coding concepts appropriate for that level.
  The code snippet should be fully functional and executable.
  After the code snippet, provide a brief explanation of what the code does. Explanation should be accurate and concise.
  Finally, generate a question about the code snippet that challenges the user to understand its functionality.

  Be creative and generate different types of questions, and don't repeat them.

  Output the codeSnippet, explanation, and question as a JSON object.

  Ensure the code snippet is properly formatted and easy to read.

  Output format: 
  {
    codeSnippet: string,
    explanation: string,
    question: string
  }`,
});

const generateCodeSnippetFlow = ai.defineFlow(
  {
    name: 'generateCodeSnippetFlow',
    inputSchema: GenerateCodeSnippetInputSchema,
    outputSchema: GenerateCodeSnippetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
