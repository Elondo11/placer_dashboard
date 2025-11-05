"use client";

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
import type { POI } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type PoiTableProps = {
  pois: POI[];
  page: number;
  totalPages: number;
};

export function PoiTable({ pois, page, totalPages }: PoiTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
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
                pois.map((poi) => (
                  <TableRow key={poi.id}>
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
                  <TableCell colSpan={8} className="h-24 text-center">
                    No results found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-end space-x-2 py-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
