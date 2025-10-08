// This file implements the Genkit flow for the AIContentAssistant story.

'use server';

/**
 * @fileOverview An AI-powered content assistant that answers questions about Elisha's experience and projects.
 *
 * - aiContentAssistant - A function that handles the AI content assistant process.
 * - AIContentAssistantInput - The input type for the aiContentAssistant function.
 * - AIContentAssistantOutput - The return type for the aiContentAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIContentAssistantInputSchema = z.object({
  query: z.string().describe('The question asked by the user about Elisha.'),
  aboutMe: z.string().describe('Elisha\'s professional introduction highlighting skills, experience, and personal attributes.'),
  projects: z.string().describe('Showcase of Elisha\'s professional projects with descriptions and technologies used.'),
  skills: z.string().describe('List of Elisha\'s technical skills and areas of expertise.'),
});
export type AIContentAssistantInput = z.infer<typeof AIContentAssistantInputSchema>;

const AIContentAssistantOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the user\'s question.'),
});
export type AIContentAssistantOutput = z.infer<typeof AIContentAssistantOutputSchema>;

export async function aiContentAssistant(input: AIContentAssistantInput): Promise<AIContentAssistantOutput> {
  return aiContentAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiContentAssistantPrompt',
  input: {schema: AIContentAssistantInputSchema},
  output: {schema: AIContentAssistantOutputSchema},
  prompt: `You are a helpful AI assistant providing information about Elisha Lawrence Sunday.
  Use the following information to answer the user's question.

  About Me: {{{aboutMe}}}
  Projects: {{{projects}}}
  Skills: {{{skills}}}

  Question: {{{query}}}
  `,
});

const aiContentAssistantFlow = ai.defineFlow(
  {
    name: 'aiContentAssistantFlow',
    inputSchema: AIContentAssistantInputSchema,
    outputSchema: AIContentAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
