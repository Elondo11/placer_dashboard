import { Suspense } from 'react';
import { Users, Store, BarChart, Download, DollarSign } from 'lucide-react';
import Link from 'next/link';
import { fetchPois, getFilterOptions } from '@/lib/data';
import { Header } from '@/components/dashboard/header';
import { Filters } from '@/components/dashboard/filters';
import { PoiTable } from '@/components/dashboard/poi-table';
import { StatCard } from '@/components/dashboard/stat-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ExportButton } from '@/components/dashboard/export-button';

export const dynamic = 'force-dynamic';

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const limit = typeof searchParams.limit === 'string' ? Number(searchParams.limit) : 10;
  const q = typeof searchParams.q === 'string' ? searchParams.q : '';
  const name = typeof searchParams.name === 'string' ? searchParams.name : '';
  const dma = typeof searchParams.dma === 'string' ? searchParams.dma : '';
  const category = typeof searchParams.category === 'string' ? searchParams.category : '';
  const city = typeof searchParams.city === 'string' ? searchParams.city : '';
  const state = typeof searchParams.state === 'string' ? searchParams.state : '';
  const status = typeof searchParams.status === 'string' ? searchParams.status : '';
  const sort = typeof searchParams.sort === 'string' ? searchParams.sort : '';

  const filterOptions = getFilterOptions();
  
  const { pois, stats, totalPages, aiSearchFailed } = await fetchPois({
    page,
    limit,
    q,
    name,
    dma,
    category,
    city,
    state,
    status,
    sort,
  });

  // Fetch all filtered data for export, without pagination
  const { pois: allFilteredPois } = await fetchPois({
    q,
    name,
    dma,
    category,
    city,
    state,
    status,
    sort,
    limit: -1
  });

  const initialFilters = { q, name, dma, category, city, state, status, sort };
  const chartLinkQuery = { q, name, dma, category, city, state, status };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      compactDisplay: 'short',
    }).format(value);
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
              <StatCard
                title="Total Sales"
                value={formatCurrency(stats.totalSales)}
                Icon={DollarSign}
              />
            </div>
            <div className="flex gap-2">
              <ExportButton data={allFilteredPois} />
              <Link href={{ pathname: '/charts', query: chartLinkQuery }}>
                <Button>
                    <BarChart className="h-4 w-4 mr-2" />
                    View Charts
                </Button>
              </Link>
            </div>
        </div>
        

        <Suspense fallback={<Skeleton className="h-48 w-full" />}>
          <Filters filterOptions={filterOptions} initialFilters={initialFilters} aiSearchFailed={aiSearchFailed} />
        </Suspense>

        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <PoiTable pois={pois} page={page} limit={limit} totalPages={totalPages} />
        </Suspense>
      </main>
    </div>
  );
}
