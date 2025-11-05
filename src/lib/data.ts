import type { POI, FetchPoisOptions, FilterOptions } from '@/lib/types';
import allPois from './pois.json';
import { smartSearchFilter } from '@/ai/flows/smart-search-filter';

const PAGE_SIZE = 10;

async function getAiFilteredPois(options: FetchPoisOptions): Promise<POI[]> {
  try {
    // The AI flow now requires the full dataset to filter from.
    const aiResult = await smartSearchFilter({
      question: options.q || '',
      pois: allPois, // Pass the entire dataset to the AI
    });
    
    if (aiResult.filteredPois) {
      // The AI is expected to return a stringified JSON array of POI objects.
      const parsedPois = JSON.parse(aiResult.filteredPois);
      if (Array.isArray(parsedPois)) {
        // We can't fully trust the AI output, so we should validate it.
        // For this exercise, we'll assume the structure is correct.
        // We also need to find the matching full objects from our source of truth.
        const returnedIds = new Set(parsedPois.map(p => p.id));
        return allPois.filter(p => returnedIds.has(p.id));
      }
    }
    return [];
  } catch (error) {
    console.error("Error processing AI search filter:", error);
    // In case of an AI error (e.g., parsing, network), fall back to a simple text search.
    const query = (options.q || '').toLowerCase();
    return allPois.filter(poi => 
        Object.values(poi).some(val => 
            String(val).toLowerCase().includes(query)
        )
    );
  }
}

export async function fetchPois(options: FetchPoisOptions = {}) {
  const { 
    page = 1, 
    limit = PAGE_SIZE, 
    chainName, 
    dma, 
    category, 
    city,
    state,
    isOpen,
    q 
  } = options;

  let filteredPois: POI[];

  if (q) {
    // If there's a smart search query, use the AI flow.
    let aiFiltered = await getAiFilteredPois(options);
    
    // The AI might not respect the other filters, so we apply them here as a safeguard.
    aiFiltered = aiFiltered.filter(poi => {
      return (
        (!chainName || poi.chain_name === chainName) &&
        (!dma || poi.dma === dma) &&
        (!category || poi.category === category) &&
        (!city || poi.city === city) &&
        (!state || poi.state === state)
      )
    });
    
    // The AI result is not filtered by `isOpen`, so we apply it here.
    filteredPois = isOpen ? aiFiltered.filter(p => p.is_open) : aiFiltered;
  } else {
    // Standard filtering logic
    filteredPois = allPois.filter(poi => {
      return (
        (!chainName || poi.chain_name === chainName) &&
        (!dma || poi.dma === dma) &&
        (!category || poi.category === category) &&
        (!city || poi.city === city) &&
        (!state || poi.state === state) &&
        (!isOpen || poi.is_open === isOpen)
      );
    });
  }

  // Calculate summary stats AFTER filtering
  const totalVenues = filteredPois.length;
  const totalVisits = filteredPois.reduce((sum, poi) => sum + poi.visits, 0);

  // Apply pagination AFTER calculating stats
  const totalPages = Math.ceil(totalVenues / limit);
  const paginatedPois = filteredPois.slice((page - 1) * limit, page * limit);

  return {
    pois: paginatedPois,
    stats: {
      totalVenues,
      totalVisits,
    },
    totalPages,
  };
}

export function getFilterOptions(): FilterOptions {
  const chains = [...new Set(allPois.map(poi => poi.chain_name).filter(Boolean))].sort();
  const dmas = [...new Set(allPois.map(poi => poi.dma).filter(Boolean))].sort();
  const categories = [...new Set(allPois.map(poi => poi.category).filter(Boolean))].sort();
  const cities = [...new Set(allPois.map(poi => poi.city).filter(Boolean))].sort();
  const states = [...new Set(allPois.map(poi => poi.state).filter(Boolean))].sort();
  
  return { chains, dmas, categories, cities, states };
}
