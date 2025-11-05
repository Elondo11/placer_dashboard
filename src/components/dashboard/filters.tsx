"use client";

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState, useTransition } from 'react';
import { Search, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { FilterOptions } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { getAutocompleteSuggestions, type AutocompleteSuggestion } from '@/ai/flows/autocomplete';
import { Autocomplete } from './autocomplete';

type FiltersProps = {
  filterOptions: FilterOptions;
  initialFilters: {
    q: string;
    dma: string;
    category: string;
    city: string;
    state: string;
    status: string;
    sort: string;
  };
  aiSearchFailed?: boolean;
};

export function Filters({ filterOptions, initialFilters, aiSearchFailed }: FiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const [q, setQ] = useState(initialFilters.q);
  const [dma, setDma] = useState(initialFilters.dma);
  const [category, setCategory] = useState(initialFilters.category);
  const [city, setCity] = useState(initialFilters.city);
  const [state, setState] = useState(initialFilters.state);
  const [status, setStatus] = useState(initialFilters.status);
  const [sort, setSort] = useState(initialFilters.sort);
  
  const [isPending, startTransition] = useTransition();

  const [suggestions, setSuggestions] = useState<AutocompleteSuggestion[]>([]);
  const [isAutocompleteOpen, setIsAutocompleteOpen] = useState(false);
  const [isFetchingSuggestions, setIsFetchingSuggestions] = useState(false);

  const createQueryString = useCallback(() => {
    const params = new URLSearchParams(searchParams);
    if (q) params.set('q', q); else params.delete('q');
    if (dma) params.set('dma', dma); else params.delete('dma');
    if (category) params.set('category', category); else params.delete('category');
    if (city) params.set('city', city); else params.delete('city');
    if (state) params.set('state', state); else params.delete('state');
    if (status) params.set('status', status); else params.delete('status');
    if (sort) params.set('sort', sort); else params.delete('sort');
    params.set('page', '1'); // Reset to first page on new filter
    return params.toString();
  }, [q, dma, category, city, state, status, sort, searchParams]);

  const handleApplyFilters = () => {
    setIsAutocompleteOpen(false);
    startTransition(() => {
      const queryString = createQueryString();
      router.push(`${pathname}?${queryString}`, { scroll: false });
    });
  };
  
  const handleClearFilters = () => {
    setIsAutocompleteOpen(false);
    startTransition(() => {
      setQ('');
      setDma('');
      setCategory('');
      setCity('');
      setState('');
      setStatus('');
      setSort('');
      router.push(pathname, { scroll: false });
    });
  };

  useEffect(() => {
    if (aiSearchFailed) {
      toast({
        variant: 'destructive',
        title: "AI Search Failed",
        description: "Could not perform AI search due to an error. Falling back to basic text search.",
      });
    }
  }, [aiSearchFailed, toast]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (q.length < 2) {
        setSuggestions([]);
        setIsAutocompleteOpen(false);
        return;
      }
      setIsFetchingSuggestions(true);
      try {
        const result = await getAutocompleteSuggestions({ query: q });
        setSuggestions(result.suggestions);
        setIsAutocompleteOpen(result.suggestions.length > 0);
      } catch (error) {
        console.error("Error fetching autocomplete suggestions:", error);
        setSuggestions([]);
        setIsAutocompleteOpen(false);
      } finally {
        setIsFetchingSuggestions(false);
      }
    };

    const debounce = setTimeout(() => {
      fetchSuggestions();
    }, 300); // Debounce requests by 300ms

    return () => clearTimeout(debounce);
  }, [q]);

  const handleSuggestionSelect = (suggestion: string) => {
    setQ(suggestion);
    setIsAutocompleteOpen(false);
    // Optionally, trigger search immediately on selection
    startTransition(() => {
      const params = new URLSearchParams(searchParams);
      params.set('q', suggestion);
      params.set('page', '1');
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-7">
        <div className="col-span-1 md:col-span-3 lg:col-span-7 relative">
          <Label htmlFor="smart-search">Smart Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="smart-search"
              placeholder="e.g., 'Show me open Walmarts in Texas'"
              className="pl-10"
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                if (e.target.value.length > 1) {
                  setIsAutocompleteOpen(true);
                } else {
                  setIsAutocompleteOpen(false);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleApplyFilters();
                if (e.key === 'Escape') setIsAutocompleteOpen(false);
              }}
              onFocus={() => {
                if (q.length > 1 && suggestions.length > 0) {
                  setIsAutocompleteOpen(true);
                }
              }}
              onBlur={() => {
                // Delay closing to allow for click events on suggestions
                setTimeout(() => setIsAutocompleteOpen(false), 150);
              }}
              autoComplete="off"
            />
             <Autocomplete
              suggestions={suggestions}
              onSelect={handleSuggestionSelect}
              isOpen={isAutocompleteOpen}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dma">DMA</Label>
          <Select value={dma} onValueChange={(value) => setDma(value === 'all' ? '' : value)}>
            <SelectTrigger id="dma">
              <SelectValue placeholder="All DMAs" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All DMAs</SelectItem>
              {filterOptions.dmas.map(d => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={category} onValueChange={(value) => setCategory(value === 'all' ? '' : value)}>
            <SelectTrigger id="category">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {filterOptions.categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Select value={city} onValueChange={(value) => setCity(value === 'all' ? '' : value)}>
            <SelectTrigger id="city">
              <SelectValue placeholder="All Cities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              {filterOptions.cities.map(c => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">State</Label>
          <Select value={state} onValueChange={(value) => setState(value === 'all' ? '' : value)}>
            <SelectTrigger id="state">
              <SelectValue placeholder="All States" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All States</SelectItem>
              {filterOptions.states.map(s => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={status} onValueChange={(value) => setStatus(value === 'all' ? '' : value)}>
            <SelectTrigger id="status">
              <SelectValue placeholder="Any Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Status</SelectItem>
              <SelectItem value="Open">Open</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
              <SelectItem value="Unknown">Unknown</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="sort">Sort By</Label>
          <Select value={sort} onValueChange={(value) => setSort(value === 'default' ? '' : value)}>
            <SelectTrigger id="sort">
              <SelectValue placeholder="Default" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default</SelectItem>
              <SelectItem value="name-asc">Name (A-Z)</SelectItem>
              <SelectItem value="name-desc">Name (Z-A)</SelectItem>
              <SelectItem value="sales-desc">Sales (High-Low)</SelectItem>
              <SelectItem value="sales-asc">Sales (Low-High)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-end space-x-2">
          <Button onClick={handleApplyFilters} disabled={isPending} className="w-full bg-primary hover:bg-primary/90">
            {isPending ? 'Filtering...' : 'Apply Filters'}
          </Button>
          <Button onClick={handleClearFilters} variant="outline" disabled={isPending}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
