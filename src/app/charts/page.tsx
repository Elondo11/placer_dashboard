import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { fetchPois } from '@/lib/data';
import { Header } from '@/components/dashboard/header';
import { PieChartCard } from '@/components/dashboard/pie-chart-card';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

export default async function ChartsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const q = typeof searchParams.q === 'string' ? searchParams.q : '';
  const dma = typeof searchParams.dma === 'string' ? searchParams.dma : '';
  const category = typeof searchParams.category === 'string' ? searchParams.category : '';
  const city = typeof searchParams.city === 'string' ? searchParams.city : '';
  const state = typeof searchParams.state === 'string' ? searchParams.state : '';
  const status = typeof searchParams.status === 'string' ? searchParams.status : '';
  
  const { charts } = await fetchPois({
    q,
    dma,
    category,
    city,
    state,
    status,
    // We don't need pagination for chart data, so fetch all
    limit: -1 
  });

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center gap-4">
          <Link href={{ pathname: '/', query: searchParams }}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Data Charts</h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
           <PieChartCard title="Venues by Status" data={charts.venuesByStatus} />
           <PieChartCard title="Top 5 States by Sales" data={charts.topStatesBySales} valueType="currency" />
           <PieChartCard title="Top 5 Cities by Sales" data={charts.topCitiesBySales} valueType="currency" />
           <PieChartCard title="Top 5 States by Visits" data={charts.topStatesByVisits} valueType="number" />
           <PieChartCard title="Top 5 Cities by Visits" data={charts.topCitiesByVisits} valueType="number" />
        </div>
      </main>
    </div>
  );
}
