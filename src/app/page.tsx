import { Suspense } from 'react';
import { Users, Store } from 'lucide-react';
import { fetchPois, getFilterOptions } from '@/lib/data';
import { Header } from '@/components/dashboard/header';
import { Filters } from '@/components/dashboard/filters';
import { PoiTable } from '@/components/dashboard/poi-table';
import { StatCard } from '@/components/dashboard/stat-card';
import { PieChartCard } from '@/components/dashboard/pie-chart-card';
import { Skeleton } from '@/components/ui/skeleton';

export const dynamic = 'force-dynamic';

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const limit = typeof searchParams.limit === 'string' ? Number(searchParams.limit) : 10;
  const q = typeof searchParams.q === 'string' ? searchParams.q : '';
  const dma = typeof searchParams.dma === 'string' ? searchParams.dma : '';
  const category = typeof searchParams.category === 'string' ? searchParams.category : '';
  const city = typeof searchParams.city === 'string' ? searchParams.city : '';
  const state = typeof searchParams.state === 'string' ? searchParams.state : '';
  const status = typeof searchParams.status === 'string' ? searchParams.status : '';
  const sort = typeof searchParams.sort === 'string' ? searchParams.sort : '';

  const filterOptions = getFilterOptions();
  
  const { pois, stats, charts, totalPages } = await fetchPois({
    page,
    limit,
    q,
    dma,
    category,
    city,
    state,
    status,
    sort,
  });

  const initialFilters = { q, dma, category, city, state, status, sort };

  const currencyFormatter = (value: number) => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    compactDisplay: 'short',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(value);

  const numberFormatter = (value: number) => new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(value);

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Venues"
            value={stats.totalVenues.toLocaleString()}
            Icon={Store}
          />
          <StatCard
            title="Total Foot Traffic"
            value={stats.totalVisits.toLocaleString()}
            Icon={Users}
          />
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
           <PieChartCard title="Venues by Status" data={charts.venuesByStatus} />
           <PieChartCard title="Top 5 States by Sales" data={charts.topStatesBySales} valueFormatter={currencyFormatter} />
           <PieChartCard title="Top 5 Cities by Sales" data={charts.topCitiesBySales} valueFormatter={currencyFormatter} />
           <PieChartCard title="Top 5 States by Visits" data={charts.topStatesByVisits} valueFormatter={numberFormatter} />
           <PieChartCard title="Top 5 Cities by Visits" data={charts.topCitiesByVisits} valueFormatter={numberFormatter} />
        </div>

        <Suspense fallback={<Skeleton className="h-48 w-full" />}>
          <Filters filterOptions={filterOptions} initialFilters={initialFilters} />
        </Suspense>

        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <PoiTable pois={pois} page={page} limit={limit} totalPages={totalPages} />
        </Suspense>
      </main>
    </div>
  );
}
