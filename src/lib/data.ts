import type { POI, FetchPoisOptions, FilterOptions } from '@/lib/types';
import allPois from './pois.json';
import { smartSearchFilter } from '@/ai/flows/smart-search-filter';

const PAGE_SIZE = 10;

async function getAiFilteredPois(options: FetchPoisOptions): Promise<POI[] | null> {
  try {
    const aiResult = await smartSearchFilter({
      question: options.q || '',
      pois: allPois,
    });
    
    if (aiResult.filteredPois) {
      const parsedPois = JSON.parse(aiResult.filteredPois);
      if (Array.isArray(parsedPois)) {
        const returnedIds = new Set(parsedPois.map(p => p.id));
        return allPois.filter(p => returnedIds.has(p.id));
      }
    }
    return [];
  } catch (error) {
    console.error("AI search failed, falling back to basic search:", error);
    return null;
  }
}

function aggregateTopN(data: POI[], key: keyof POI, valueKey: keyof POI, n: number) {
  const aggregation = data.reduce((acc, poi) => {
    const groupKey = poi[key] as string;
    if (groupKey) {
      acc[groupKey] = (acc[groupKey] || 0) + (poi[valueKey] as number);
    }
    return acc;
  }, {} as Record<string, number>);

  const sorted = Object.entries(aggregation)
    .sort(([, a], [, b]) => b - a);

  const topN = sorted.slice(0, n);
  const otherTotal = sorted.slice(n).reduce((sum, [, value]) => sum + value, 0);

  const chartData = topN.map(([name, value]) => ({ name, value }));

  if (sorted.length > n) {
    chartData.push({ name: 'Other', value: otherTotal });
  }

  return chartData;
}


export async function fetchPois(options: FetchPoisOptions = {}) {
  const { 
    page = 1, 
    limit = PAGE_SIZE, 
    dma, 
    category, 
    city,
    state,
    status,
    q,
    sort
  } = options;

  let filteredPois: POI[];
  let aiSearchFailed = false;

  if (q) {
    let aiFiltered = await getAiFilteredPois(options);
    
    if (aiFiltered === null) {
      aiSearchFailed = true;
      const query = q.toLowerCase();
      aiFiltered = allPois.filter(poi => 
        Object.values(poi).some(val => 
            String(val).toLowerCase().includes(query)
        )
      );
    }

    filteredPois = aiFiltered.filter(poi => {
      return (
        (!dma || poi.dma === dma) &&
        (!category || poi.category === category) &&
        (!city || poi.city === city) &&
        (!state || poi.state === state) &&
        (!status || poi.status === status)
      )
    });
  } else {
    filteredPois = allPois.filter(poi => {
      return (
        (!dma || poi.dma === dma) &&
        (!category || poi.category === category) &&
        (!city || poi.city === city) &&
        (!state || poi.state === state) &&
        (!status || poi.status === status)
      );
    });
  }

  // Sorting logic
  if (sort) {
    if (sort === 'name-asc') {
      filteredPois.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name-desc') {
      filteredPois.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'sales-asc') {
      filteredPois.sort((a, b) => a.sales - b.sales);
    } else if (sort === 'sales-desc') {
      filteredPois.sort((a, b) => b.sales - a.sales);
    }
  }


  // Calculate summary stats and chart data AFTER filtering
  const totalVenues = filteredPois.length;
  const totalVisits = filteredPois.reduce((sum, poi) => sum + poi.visits, 0);
  const totalSales = filteredPois.reduce((sum, poi) => sum + poi.sales, 0);

  const statusDistribution = filteredPois.reduce((acc, poi) => {
    acc[poi.status] = (acc[poi.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const venuesByStatus = Object.entries(statusDistribution).map(([name, value]) => ({ name, value }));
  const topStatesBySales = aggregateTopN(filteredPois, 'state', 'sales', 5);
  const topCitiesBySales = aggregateTopN(filteredPois, 'city', 'sales', 5);
  const topVenuesBySales = aggregateTopN(filteredPois, 'name', 'sales', 5);
  const topStatesByVisits = aggregateTopN(filteredPois, 'state', 'visits', 5);
  const topCitiesByVisits = aggregateTopN(filteredPois, 'city', 'visits', 5);
  const topVenuesByVisits = aggregateTopN(filteredPois, 'name', 'visits', 5);


  // Apply pagination AFTER calculating stats (if limit is not -1)
  const totalPages = limit > 0 ? Math.ceil(totalVenues / limit) : 1;
  const paginatedPois = limit > 0 ? filteredPois.slice((page - 1) * limit, page * limit) : filteredPois;

  return {
    pois: paginatedPois as POI[],
    stats: {
      totalVenues,
      totalVisits,
      totalSales,
    },
    charts: {
      venuesByStatus,
      topStatesBySales,
      topCitiesBySales,
      topVenuesBySales,
      topStatesByVisits,
      topCitiesByVisits,
      topVenuesByVisits,
    },
    totalPages,
    aiSearchFailed,
  };
}

export function getFilterOptions(): FilterOptions {
  const dmas = [...new Set(allPois.map(poi => poi.dma).filter(Boolean))].sort();
  const categories = [...new Set(allPois.map(poi => poi.category).filter(Boolean))].sort();
  const cities = [...new Set(allPois.map(poi => poi.city).filter(Boolean))].sort();
  const states = [...new Set(allPois.map(poi => poi.state).filter(Boolean))].sort();
  
  return { dmas, categories, cities, states };
}
