
'use server';

/**
 * @fileOverview This file implements the Smart Search Filter flow, allowing users to filter POIs based on a question.
 *
 * - smartSearchFilter - A function that takes a user question and returns a filtered list of POIs.
 * - SmartSearchFilterInput - The input type for the smartSearchFilter function.
 * - SmartSearchFilterOutput - The return type for the smartSearchFilter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import type { POI } from '@/lib/types';

const SmartSearchFilterInputSchema = z.object({
  question: z.string().describe('The user question to filter POIs.'),
  pois: z.array(z.any()).describe('The full list of POIs to filter from.'),
});
export type SmartSearchFilterInput = z.infer<typeof SmartSearchFilterInputSchema>;

const SmartSearchFilterOutputSchema = z.object({
  filteredPois: z.string().describe('A stringified JSON array of POIs based on the user question.'),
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

  Based on the user's question, return a stringified JSON array of the POIs that match the question from the provided list.

  User Question: {{{question}}}
  
  Available POIs:
  {{{json pois}}}

  Return a stringified JSON array of POIs that match the question.
  `,
});

const smartSearchFilterFlow = ai.defineFlow(
  {
    name: 'smartSearchFilterFlow',
    inputSchema: SmartSearchFilterInputSchema,
    outputSchema: SmartSearchFilterOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (error) {
      console.error("Error in smartSearchFilterFlow:", error);
      // Return an empty array of pois as a string
      return { filteredPois: "[]" };
    }
  }
);
