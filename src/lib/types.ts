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
  dma?: string;
  category?: string;
  city?: string;
  state?: string;
  status?: string;
  q?: string;
  sort?: string;
};

export type FilterOptions = {
  dmas: string[];
  categories: string[];
  cities: string[];
  states: string[];
};
