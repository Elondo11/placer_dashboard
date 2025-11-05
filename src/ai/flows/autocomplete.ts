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

const autocompleteFlow = ai.defineFlow(
  {
    name: 'autocompleteFlow',
    inputSchema: AutocompleteInputSchema,
    outputSchema: AutocompleteOutputSchema,
  },
  async ({ query }) => {
    if (query.length < 2) {
      return { suggestions: [] };
    }

    const lowerCaseQuery = query.toLowerCase();
    const suggestions: AutocompleteSuggestion[] = [];
    const addedSuggestions = new Set<string>();

    const addToSuggestions = (suggestion: string, category: string) => {
      const key = `${suggestion}|${category}`;
      if (!addedSuggestions.has(key)) {
        suggestions.push({ suggestion, category });
        addedSuggestions.add(key);
      }
    };

    for (const poi of allPois) {
      if (suggestions.length >= 5) break;

      if (poi.name && poi.name.toLowerCase().includes(lowerCaseQuery)) {
        addToSuggestions(poi.name, 'name');
      }
      if (suggestions.length >= 5) break;
      
      if (poi.category && poi.category.toLowerCase().includes(lowerCaseQuery)) {
        addToSuggestions(poi.category, 'category');
      }
      if (suggestions.length >= 5) break;

      if (poi.city && poi.city.toLowerCase().includes(lowerCaseQuery)) {
        addToSuggestions(poi.city, 'city');
      }
      if (suggestions.length >= 5) break;
      
      if (poi.state && poi.state.toLowerCase().includes(lowerCaseQuery)) {
        addToSuggestions(poi.state, 'state');
      }
       if (suggestions.length >= 5) break;

      if (poi.dma && poi.dma.toLowerCase().includes(lowerCaseQuery)) {
        addToSuggestions(poi.dma, 'dma');
      }
    }
    
    // Deduplicate and sort
    const uniqueSuggestions = Array.from(new Set(suggestions.map(s => JSON.stringify(s)))).map(s => JSON.parse(s));
    
    return { suggestions: uniqueSuggestions.slice(0, 5) };
  }
);
