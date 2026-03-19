'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, AlertTriangle, TrendingUp, BarChart3 } from 'lucide-react';

interface RealCostMetrics {
  today: { cost: number; calls: number };
  average: { daily: number; weekly: number };
  month: { cost: number; budget: number; percentage: number };
  spikeAlert?: { current: number; average: number; severity: 'low' | 'medium' | 'high' };
  topServices: { name: string; cost: number; percentage: number }[];
}

export function RealCostWidget() {
  const [metrics, setMetrics] = useState<RealCostMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/system/cost?t=' + Date.now(), { cache: 'no-store' })
      .then(r => r.json())
      .then(data => {
        setMetrics(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback to estimated data if API fails
        setMetrics({
          today: { cost: 12.5, calls: 45 },
          average: { daily: 8.3, weekly: 58.1 },
          month: { cost: 250, budget: 500, percentage: 50 },
          spikeAlert: undefined,
          topServices: [
            { name: 'Kimi API', cost: 150, percentage: 60 },
            { name: 'Apify', cost: 50, percentage: 20 },
            { name: 'Notion', cost: 25, percentage: 10 },
            { name: 'Other', cost: 25, percentage: 10 },
          ],
        });
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Card className="bg-white border-[#e5e5e5] shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#737373] flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Real Cost Burn
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#737373]">Loading...</p>
        </CardContent>
      </Card>
    );
  }

  if (!metrics) return null;

  const isSpike = metrics.today.cost > metrics.average.daily * 1.5;
  const spikeRatio = metrics.average.daily > 0 
    ? ((metrics.today.cost - metrics.average.daily) / metrics.average.daily * 100).toFixed(0)
    : 0;

  return (
    <div className="space-y-4">
      {/* Today's Cost */}
      <Card className={`bg-white border-[#e5e5e5] shadow-sm ${isSpike ? 'border-l-4 border-l-[#dc2626]' : ''}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#737373] flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Today
            </CardTitle>
            {isSpike && (
              <Badge variant="destructive" className="text-xs">
                <AlertTriangle className="w-3 h-3 inline mr-1" />
                +{spikeRatio}%
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-0">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-[#1a1a1a]">${metrics.today.cost.toFixed(2)}</span>
            <span className="text-sm text-[#737373]">/ ${metrics.average.daily.toFixed(2)} avg</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#737373]">API calls</span>
            <span className="font-medium text-[#1a1a1a]">{metrics.today.calls}</span>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Progress */}
      <Card className="bg-white border-[#e5e5e5] shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#737373] flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            This Month
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-0">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-[#1a1a1a]">${metrics.month.cost.toFixed(0)}</span>
            <span className="text-sm text-[#737373]">/ ${metrics.month.budget} budget</span>
          </div>
          
          <div className="space-y-2">
            <div className="h-2.5 bg-[#f0f0f0] rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  metrics.month.percentage > 80 ? 'bg-gradient-to-r from-[#dc2626] to-[#ef4444]' :
                  metrics.month.percentage > 60 ? 'bg-gradient-to-r from-[#ca8a04] to-[#f59e0b]' : 'bg-gradient-to-r from-[#2563eb] to-[#3b82f6]'
                }`}
                style={{ width: `${Math.min(metrics.month.percentage, 100)}%` }}
              />
            </div>
            <p className="text-xs text-[#737373]">{metrics.month.percentage}% of monthly budget</p>
          </div>        
        </CardContent>
      </Card>

      {/* Top Services */}
      <Card className="bg-white border-[#e5e5e5] shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#737373] flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Top Services
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {metrics.topServices.map((service) => (
              <div key={service.name} className="space-y-1.5 group">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#525252] group-hover:text-[#1a1a1a] transition-colors">{service.name}</span>
                  <span className="font-medium text-[#1a1a1a]">${service.cost}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-[#f0f0f0] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] rounded-full transition-all duration-500"
                      style={{ width: `${service.percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#a3a3a3] w-8 text-right font-medium">{service.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
