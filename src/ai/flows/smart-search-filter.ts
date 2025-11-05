'use server';

/**
 * @fileOverview This file implements the Smart Search Filter flow, allowing users to filter POIs based on a question.
 *
 * - smartSearchFilter - A function that takes a user question and returns a filtered list of POIs.
 * - SmartSearchFilterInput - The input type for the smartSearchFilter function.
 * - SmartSearchFilterOutput - The return type for the smartSearchFilter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartSearchFilterInputSchema = z.object({
  question: z.string().describe('The user question to filter POIs.'),
  chainName: z.string().optional().describe('The chain name to filter by.'),
  dma: z.string().optional().describe('The DMA to filter by.'),
  category: z.string().optional().describe('The category to filter by.'),
});
export type SmartSearchFilterInput = z.infer<typeof SmartSearchFilterInputSchema>;

const SmartSearchFilterOutputSchema = z.object({
  filteredPois: z.string().describe('A filtered list of POIs based on the user question.'),
});
export type SmartSearchFilterOutput = z.infer<typeof SmartSearchFilterOutputSchema>;

export async function smartSearchFilter(input: SmartSearchFilterInput): Promise<SmartSearchFilterOutput> {
  return smartSearchFilterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartSearchFilterPrompt',
  input: {schema: SmartSearchFilterInputSchema},
  output: {schema: SmartSearchFilterOutputSchema},
  prompt: `You are a helpful assistant designed to filter a list of Points of Interest (POIs) based on a user's question. The POIs have the following attributes: name, chain_name, category, dma, city, state, visits, and is_open.

  Based on the user's question, return a stringified JSON array of the POIs that match the question. Consider the chain_name, dma, and category filters if they are present.

  User Question: {{{question}}}
  Chain Name Filter: {{{chainName}}}
  DMA Filter: {{{dma}}}
  Category Filter: {{{category}}}

  Return a stringified JSON array of POIs that match the question, and filters.
  `,
});

const smartSearchFilterFlow = ai.defineFlow(
  {
    name: 'smartSearchFilterFlow',
    inputSchema: SmartSearchFilterInputSchema,
    outputSchema: SmartSearchFilterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
