"use client"

import * as React from "react"
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(var(--muted))",
];

type ChartDataItem = {
  name: string;
  value: number;
};

type PieChartCardProps = {
  title: string;
  data: ChartDataItem[];
  valueType?: 'currency' | 'number' | 'default';
};

export function PieChartCard({ title, data, valueType = 'default' }: PieChartCardProps) {
  const totalValue = React.useMemo(() => {
    return data.reduce((sum, item) => sum + item.value, 0);
  }, [data]);
  
  const chartData = React.useMemo(() => {
    return data.filter(item => item.name !== 'Other');
  }, [data]);

  const valueFormatter = React.useCallback((value: number) => {
    switch(valueType) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          notation: 'compact',
          compactDisplay: 'short',
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }).format(value);
      case 'number':
        return new Intl.NumberFormat('en-US', {
          notation: 'compact',
          compactDisplay: 'short',
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }).format(value);
      default:
        return value.toLocaleString();
    }
  }, [valueType]);


  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {data && data.length > 0 ? (
          <div className="flex flex-col items-center gap-4">
            <div className="h-40 w-full">
              <ResponsiveContainer>
                <PieChart>
                  <Tooltip
                    cursor={{ fill: "hsl(var(--background))" }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const item = payload[0].payload;
                        const percentage = totalValue > 0 ? ((item.value / totalValue) * 100).toFixed(1) : 0;
                        return (
                          <div className="rounded-lg border bg-background p-2 text-sm shadow-sm">
                            <div className="grid grid-cols-2 gap-2">
                              <div className="flex flex-col">
                                <span className="text-muted-foreground">{item.name}</span>
                                <span className="font-bold">
                                  {valueFormatter(item.value)} ({percentage}%)
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    innerRadius={50}
                    paddingAngle={2}
                    strokeWidth={0}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex w-full flex-col gap-2 text-sm">
              {data.map((entry, index) => {
                const percentage = totalValue > 0 ? ((entry.value / totalValue) * 100).toFixed(1) : 0;
                return (
                  <div key={entry.name} className="flex items-center gap-2">
                    <div
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="flex-1 truncate text-muted-foreground">{entry.name}</span>
                    <span className="ml-auto font-medium">{valueFormatter(entry.value)}</span>
                    <span className="w-12 text-right text-muted-foreground">({percentage}%)</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            No data to display
          </div>
        )}
      </CardContent>
    </Card>
  )
}
