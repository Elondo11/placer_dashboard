'use server';

/**
 * @fileOverview This file implements the autocomplete flow for the smart search.
 *
 * - getAutocompleteSuggestions - A function that takes a partial query and returns a list of suggestions.
 * - AutocompleteInput - The input type for the getAutocompleteSuggestions function.
 * - AutocompleteOutput - The return type for the getAutocompleteSuggestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import allPois from '@/lib/pois.json';

const AutocompleteInputSchema = z.object({
  query: z.string().describe('The partial query from the user.'),
});
export type AutocompleteInput = z.infer<typeof AutocompleteInputSchema>;

const AutocompleteSuggestionSchema = z.object({
  suggestion: z.string().describe('The autocomplete suggestion.'),
  category: z.string().describe('The category of the suggestion (e.g., name, state, category).'),
});

const AutocompleteOutputSchema = z.object({
  suggestions: z.array(AutocompleteSuggestionSchema).describe('A list of autocomplete suggestions with their categories.'),
});
export type AutocompleteOutput = z.infer<typeof AutocompleteOutputSchema>;
export type AutocompleteSuggestion = z.infer<typeof AutocompleteSuggestionSchema>;

export async function getAutocompleteSuggestions(input: AutocompleteInput): Promise<AutocompleteOutput> {
  return autocompleteFlow(input);
}

// To provide better suggestions, we'll give the AI some context on what fields are available.
const poiFields = ['name', 'chain_name', 'category', 'dma', 'city', 'state'];

const prompt = ai.definePrompt({
  name: 'autocompletePrompt',
  input: { schema: AutocompleteInputSchema },
  output: { schema: AutocompleteOutputSchema },
  prompt: `You are an autocomplete assistant. Based on the user's partial query, provide a short list of relevant and diverse suggestions (up to 5).
The suggestions should help the user search a database of Points of Interest.

Available fields for searching are: ${poiFields.join(', ')}.

Examples of good suggestions for the query "wa":
- suggestion: "Walmart", category: "name"
- suggestion: "Washington", category: "state"
- suggestion: "WA", category: "state"

User's partial query: "{{query}}"

Provide a JSON object with a "suggestions" array, where each object has a "suggestion" and "category" field.
`,
});

const autocompleteFlow = ai.defineFlow(
  {
    name: 'autocompleteFlow',
    inputSchema: AutocompleteInputSchema,
    outputSchema: AutocompleteOutputSchema,
  },
  async (input) => {
    // For a more robust solution, this could also perform a direct search on the JSON data
    // and combine results with the AI suggestions. For this case, we'll rely on the AI.
    if (input.query.length < 2) {
      return { suggestions: [] };
    }
    const { output } = await prompt(input);
    return output || { suggestions: [] };
  }
);
