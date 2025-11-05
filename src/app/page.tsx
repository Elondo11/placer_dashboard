import { Suspense } from 'react';
import { Users, Store } from 'lucide-react';
import { fetchPois, getFilterOptions } from '@/lib/data';
import { Header } from '@/components/dashboard/header';
import { Filters } from '@/components/dashboard/filters';
import { PoiTable } from '@/components/dashboard/poi-table';
import { StatCard } from '@/components/dashboard/stat-card';
import { Skeleton } from '@/components/ui/skeleton';

export const dynamic = 'force-dynamic';

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const q = typeof searchParams.q === 'string' ? searchParams.q : '';
  const chainName = typeof searchParams.chainName === 'string' ? searchParams.chainName : '';
  const dma = typeof searchParams.dma === 'string' ? searchParams.dma : '';
  const category = typeof searchParams.category === 'string' ? searchParams.category : '';
  const city = typeof searchParams.city === 'string' ? searchParams.city : '';
  const state = typeof searchParams.state === 'string' ? searchParams.state : '';
  const status = typeof searchParams.status === 'string' ? searchParams.status : '';

  const filterOptions = getFilterOptions();
  
  const { pois, stats, totalPages } = await fetchPois({
    page,
    q,
    chainName,
    dma,
    category,
    city,
    state,
    status,
  });

  const initialFilters = { q, chainName, dma, category, city, state, status };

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
        
        <Suspense fallback={<Skeleton className="h-48 w-full" />}>
          <Filters filterOptions={filterOptions} initialFilters={initialFilters} />
        </Suspense>

        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <PoiTable pois={pois} page={page} totalPages={totalPages} />
        </Suspense>
      </main>
    </div>
  );
}
