import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { fetchPois } from '@/lib/data';
import { Header } from '@/components/dashboard/header';
import { Button } from '@/components/ui/button';
import { ChartSelector } from '@/components/dashboard/chart-selector';
import type { ChartData } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function ChartsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const q = typeof searchParams.q === 'string' ? searchParams.q : '';
  const name = typeof searchParams.name === 'string' ? searchParams.name : '';
  const dma = typeof searchParams.dma === 'string' ? searchParams.dma : '';
  const category = typeof searchParams.category === 'string' ? searchParams.category : '';
  const city = typeof searchParams.city === 'string' ? searchParams.city : '';
  const state = typeof searchParams.state === 'string' ? searchParams.state : '';
  const status = typeof searchParams.status === 'string' ? searchParams.status : '';
  
  const chartParams = searchParams.chart;
  const selectedCharts = Array.isArray(chartParams) ? chartParams : (typeof chartParams === 'string' ? [chartParams] : []);
  const initialCharts = selectedCharts.length > 0 ? selectedCharts as (keyof ChartData)[] : ['venuesByStatus' as keyof ChartData];


  const { charts } = await fetchPois({
    q,
    name,
    dma,
    category,
    city,
    state,
    status,
    limit: -1 
  });

  const backLinkQuery = { q, name, dma, category, city, state, status };

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-4">
          <Link href={{ pathname: '/', query: backLinkQuery }}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Data Charts</h1>
        </div>
        
        <ChartSelector charts={charts} initialCharts={initialCharts} />

      </main>
    </div>
  );
}
