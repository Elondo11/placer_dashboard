"use client";

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { POI } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

type PoiTableProps = {
  pois: POI[];
  page: number;
  limit: number;
  totalPages: number;
};

export function PoiTable({ pois, page, limit, totalPages }: PoiTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [goToPage, setGoToPage] = useState(String(page));
  const [limitInput, setLimitInput] = useState(String(limit));


  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleLimitChange = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newLimit = Number(limitInput);
    if (newLimit < 1) return;
    const params = new URLSearchParams(searchParams);
    params.set('limit', String(newLimit));
    params.set('page', '1'); // Reset to first page when limit changes
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleGoToPage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const pageNum = Number(goToPage);
    if (pageNum >= 1 && pageNum <= totalPages) {
      handlePageChange(pageNum);
    }
  };

  const getStatusClass = (status: POI['status']) => {
    switch (status) {
      case 'Open':
        return 'bg-green-500/20 text-green-500';
      case 'Closed':
        return 'bg-red-500/20 text-red-500';
      default:
        return 'bg-gray-500/20 text-gray-500';
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Points of Interest</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">#</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>DMA</TableHead>
                <TableHead>City</TableHead>
                <TableHead>State</TableHead>
                <TableHead className="text-right">Visits (Oct 2023)</TableHead>
                <TableHead className="text-right">Sales (Oct 2023)</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pois.length > 0 ? (
                pois.map((poi, index) => (
                  <TableRow key={poi.id}>
                    <TableCell className="font-medium">{(page - 1) * limit + index + 1}</TableCell>
                    <TableCell className="font-medium">{poi.name}</TableCell>
                    <TableCell>{poi.category}</TableCell>
                    <TableCell>{poi.dma}</TableCell>
                    <TableCell>{poi.city}</TableCell>
                    <TableCell>{poi.state}</TableCell>
                    <TableCell className="text-right">
                      {poi.visits.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(poi.sales)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge 
                        variant={poi.status === 'Closed' ? 'destructive' : 'secondary'}
                        className={cn(getStatusClass(poi.status))}
                      >
                        {poi.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} className="h-24 text-center">
                    No results found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {totalPages > 0 && (
          <div className="flex items-center justify-between space-x-2 py-4">
             <form onSubmit={handleLimitChange} className="flex items-center space-x-2">
                <Label htmlFor="rows-per-page" className="text-sm text-muted-foreground whitespace-nowrap">Rows per page:</Label>
                <Input
                  id="rows-per-page"
                  type="number"
                  value={limitInput}
                  onChange={(e) => setLimitInput(e.target.value)}
                  className="h-8 w-16"
                  min="1"
                />
              </form>
            <div className="flex items-center space-x-6">
              <form onSubmit={handleGoToPage} className="flex items-center space-x-2">
                <Label htmlFor="go-to-page" className="text-sm text-muted-foreground whitespace-nowrap">Go to page:</Label>
                <Input
                  id="go-to-page"
                  type="number"
                  value={goToPage}
                  onChange={(e) => setGoToPage(e.target.value)}
                  className="h-8 w-16"
                  min="1"
                  max={totalPages}
                />
              </form>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page <= 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page >= totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
