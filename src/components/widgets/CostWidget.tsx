'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface Metrics {
  today: { cost: number; hours: number };
  month: { cost: number; budget: number; percentage: number };
  accuracy: number;
}

export function CostWidget() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/metrics?t=' + Date.now(), { cache: 'no-store' })
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(data => {
        console.log('Metrics loaded:', data);
        setMetrics(data);
      })
      .catch(err => {
        console.error('Failed to load metrics:', err);
        setError(err.message);
      });
  }, []);

  if (error) return <div className="text-red-500 text-xs">Error: {error}</div>;
  if (!metrics) return <div className="text-muted-foreground text-sm">Loading...</div>;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">💰 Budget</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Today</span>
            <span className="font-medium">
              ${metrics.today.cost.toFixed(2)} / {metrics.today.hours.toFixed(1)}h
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">This Month</span>
            <span className="font-medium">
              ${metrics.month.cost.toFixed(0)} / ${metrics.month.budget}
            </span>
          </div>
          <Progress value={metrics.month.percentage} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {metrics.month.percentage}% of budget used
          </p>
        </div>

        <div className="pt-2 border-t">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Est. Accuracy</span>
            <span className="font-medium">{metrics.accuracy}%</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {metrics.accuracy >= 80 ? '✅ On track' : '⚠️ Estimates need tuning'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
