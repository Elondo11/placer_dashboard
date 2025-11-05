export type POI = {
  id: string;
  name: string;
  chain_name: string;
  category: string;
  dma: string;
  city: string;
  state: string;
  visits: number;
  status: 'Open' | 'Closed' | 'Unknown';
};

export type FetchPoisOptions = {
  page?: number;
  limit?: number;
  dma?: string;
  category?: string;
  city?: string;
  state?: string;
  status?: string;
  q?: string;
};

export type FilterOptions = {
  dmas: string[];
  categories: string[];
  cities: string[];
  states: string[];
};
