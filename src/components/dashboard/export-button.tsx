'use client';

import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import type { POI } from '@/lib/types';

type ExportButtonProps = {
  data: POI[];
  filename?: string;
};

export function ExportButton({ data, filename = 'venues.csv' }: ExportButtonProps) {
  const convertToCSV = (jsonData: POI[]) => {
    if (jsonData.length === 0) {
      return '';
    }
    const headers = Object.keys(jsonData[0]);
    const csvRows = [headers.join(',')];

    for (const row of jsonData) {
      const values = headers.map(header => {
        const escaped = ('' + row[header as keyof POI]).replace(/"/g, '\\"');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(','));
    }

    return csvRows.join('\n');
  };

  const handleExport = () => {
    const csvData = convertToCSV(data);
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Button onClick={handleExport} variant="outline">
      <Download className="h-4 w-4 mr-2" />
      Export CSV
    </Button>
  );
}
