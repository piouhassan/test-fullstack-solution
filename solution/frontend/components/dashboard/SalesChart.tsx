'use client';

import { useMemo } from 'react';

interface SalesData {
  date: string;
  sales: number;
}

interface SalesChartProps {
  data: SalesData[];
}

export default function SalesChart({ data }: SalesChartProps) {
  const maxSales = useMemo(() => Math.max(...data.map(d => d.sales), 1), [data]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Sales Overview (Last 30 Days)
      </h3>

      <div className="relative h-64">
        <div className="absolute inset-0 flex items-end justify-between space-x-2">
          {data.map((item, index) => {
            const height = (item.sales / maxSales) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col items-center group">
                <div className="relative w-full">
                  <div
                    className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors cursor-pointer"
                    style={{ height: `${height * 2.4}px` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                      {item.sales} sales
                    </div>
                  </div>
                </div>
                {index % 5 === 0 && (
                  <span className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    {new Date(item.date).getDate()}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>Total: {data.reduce((sum, d) => sum + d.sales, 0)} sales</span>
        <span>Avg: {Math.round(data.reduce((sum, d) => sum + d.sales, 0) / data.length)} per day</span>
      </div>
    </div>
  );
}
