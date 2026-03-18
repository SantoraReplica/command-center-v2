import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = getDb();
  
  const todayCost = db.prepare(`
    SELECT COALESCE(SUM(cost_usd), 0) as total
    FROM time_entries
    WHERE date(started_at) = date('now')
  `).get() as { total: number };

  const todayHours = db.prepare(`
    SELECT COALESCE(SUM(duration_minutes), 0) / 60.0 as total
    FROM time_entries
    WHERE date(started_at) = date('now')
  `).get() as { total: number };

  const monthCost = db.prepare(`
    SELECT COALESCE(SUM(cost_usd), 0) as total
    FROM time_entries
    WHERE strftime('%Y-%m', started_at) = strftime('%Y-%m', 'now')
  `).get() as { total: number };

  const accuracy = db.prepare(`
    SELECT AVG(avg_accuracy) as avg
    FROM estimation_accuracy
  `).get() as { avg: number };

  return NextResponse.json({
    today: {
      cost: todayCost.total,
      hours: todayHours.total
    },
    month: {
      cost: monthCost.total,
      budget: 500,
      percentage: Math.round((monthCost.total / 500) * 100)
    },
    accuracy: Math.round((accuracy.avg || 1) * 100)
  });
}
