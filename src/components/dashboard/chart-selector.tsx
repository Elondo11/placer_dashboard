"use client";

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PieChartCard } from './pie-chart-card';
import type { ChartData } from '@/lib/types';
import { Card } from '../ui/card';

type ChartSelectorProps = {
  charts: ChartData;
  initialChart: keyof ChartData;
};

const chartOptions: { value: keyof ChartData; label: string, valueType?: 'currency' | 'number' }[] = [
  { value: 'venuesByStatus', label: 'Venues by Status' },
  { value: 'topStatesBySales', label: 'Top 5 States by Sales', valueType: 'currency' },
  { value: 'topCitiesBySales', label: 'Top 5 Cities by Sales', valueType: 'currency' },
  { value: 'topVenuesBySales', label: 'Top 5 Venues by Sales', valueType: 'currency' },
  { value: 'topStatesByVisits', label: 'Top 5 States by Visits', valueType: 'number' },
  { value: 'topCitiesByVisits', label: 'Top 5 Cities by Visits', valueType: 'number' },
  { value: 'topVenuesByVisits', label: 'Top 5 Venues by Visits', valueType: 'number' },
];

export function ChartSelector({ charts, initialChart }: ChartSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedChart, setSelectedChart] = useState(initialChart);

  const handleChartChange = (value: keyof ChartData) => {
    setSelectedChart(value);
    const params = new URLSearchParams(searchParams);
    params.set('chart', value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const currentChart = chartOptions.find(opt => opt.value === selectedChart);
  const chartData = charts[selectedChart];

  return (
    <div className="grid gap-4">
      <Card>
        <div className="p-4">
          <Select onValueChange={handleChartChange} defaultValue={selectedChart}>
            <SelectTrigger className="w-full md:w-[300px]">
              <SelectValue placeholder="Select a chart" />
            </SelectTrigger>
            <SelectContent>
              {chartOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>
      
      {currentChart && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="md:col-span-1 lg:col-span-1">
                <PieChartCard
                    title={currentChart.label}
                    data={chartData}
                    valueType={currentChart.valueType || 'default'}
                />
            </div>
        </div>
      )}
    </div>
  );
}
