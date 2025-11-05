export type POI = {
  id: string;
  name: string;
  category: string;
  dma: string;
  city: string;
  state: string;
  visits: number;
  sales: number;
  status: 'Open' | 'Closed' | 'Unknown';
};

export type FetchPoisOptions = {
  page?: number;
  limit?: number;
  name?: string;
  dma?: string;
  category?: string;
  city?: string;
  state?: string;
  status?: string;
  q?: string;
  sort?: string;
};

export type FetchPoisResult = {
  pois: POI[];
  stats: {
    totalVenues: number;
    totalVisits: number;
    totalSales: number;
  };
  charts: ChartData;
  totalPages: number;
  aiSearchFailed?: boolean;
}

export type FilterOptions = {
  names: string[];
  dmas: string[];
  categories: string[];
  cities: string[];
  states: string[];
};

export type ChartData = {
  venuesByStatus: { name: string; value: number }[];
  topStatesBySales: { name: string; value: number }[];
  topCitiesBySales: { name: string; value: number }[];
  topVenuesBySales: { name: string; value: number }[];
  topStatesByVisits: { name: string; value: number }[];
  topCitiesByVisits: { name: string; value: number }[];
  topVenuesByVisits: { name: string; value: number }[];
}
