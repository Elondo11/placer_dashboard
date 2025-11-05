"use client";

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PieChartCard } from './pie-chart-card';
import type { ChartData } from '@/lib/types';
import { Card } from '../ui/card';
import { MultiSelect, type MultiSelectItem } from './multi-select';
import { Button } from '../ui/button';

type ChartSelectorProps = {
  charts: ChartData;
  initialCharts: (keyof ChartData)[];
};

const chartOptions: MultiSelectItem[] = [
  { value: 'venuesByStatus', label: 'Venues by Status' },
  { value: 'topStatesBySales', label: 'Top 5 States by Sales' },
  { value: 'topCitiesBySales', label: 'Top 5 Cities by Sales' },
  { value: 'topVenuesBySales', label: 'Top 5 Venues by Sales' },
  { value: 'topStatesByVisits', label: 'Top 5 States by Visits' },
  { value: 'topCitiesByVisits', label: 'Top 5 Cities by Visits' },
  { value: 'topVenuesByVisits', label: 'Top 5 Venues by Visits' },
];

const chartValueTypes: Record<keyof ChartData, 'currency' | 'number' | 'default'> = {
  venuesByStatus: 'number',
  topStatesBySales: 'currency',
  topCitiesBySales: 'currency',
  topVenuesBySales: 'currency',
  topStatesByVisits: 'number',
  topCitiesByVisits: 'number',
  topVenuesByVisits: 'number',
};

export function ChartSelector({ charts, initialCharts }: ChartSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedCharts, setSelectedCharts] = useState<string[]>(initialCharts);

  const handleChartChange = (selected: string[]) => {
    setSelectedCharts(selected);
    const params = new URLSearchParams(searchParams);
    params.delete('chart');
    selected.forEach(chart => params.append('chart', chart));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleSelectAll = () => {
    const allChartValues = chartOptions.map(opt => opt.value);
    handleChartChange(allChartValues);
  }

  const handleClear = () => {
    handleChartChange([]);
  }

  const currentCharts = chartOptions.filter(opt => selectedCharts.includes(opt.value));
  
  return (
    <div className="grid gap-4">
      <Card>
        <div className="p-4 flex flex-col md:flex-row gap-4">
          <MultiSelect
            items={chartOptions}
            selected={selectedCharts}
            onChange={handleChartChange}
            className="w-full md:w-[300px]"
            placeholder="Select charts..."
          />
          <div className='flex gap-2'>
            <Button onClick={handleSelectAll}>Select All</Button>
            <Button variant="outline" onClick={handleClear}>Clear selection</Button>
          </div>
        </div>
      </Card>
      
      {currentCharts.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {currentCharts.map(chartOption => {
              const chartKey = chartOption.value as keyof ChartData;
              const chartData = charts[chartKey];
              return (
                  <div key={chartKey} className="md:col-span-1 lg:col-span-1">
                      <PieChartCard
                          title={chartOption.label}
                          data={chartData}
                          valueType={chartValueTypes[chartKey]}
                      />
                  </div>
              )
          })}
        </div>
      ) : (
        <Card className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Select one or more charts to display.</p>
        </Card>
      )}
    </div>
  );
}
