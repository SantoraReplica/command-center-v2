import { NextResponse } from 'next/server';

export async function GET() {
  // Mock cost data - replace with actual API call to track real costs
  const data = {
    today: { cost: 12.5, calls: 45 },
    average: { daily: 8.3, weekly: 58.1 },
    month: { cost: 250, budget: 500, percentage: 50 },
    topServices: [
      { name: 'Kimi API', cost: 150, percentage: 60 },
      { name: 'Apify', cost: 50, percentage: 20 },
      { name: 'Notion', cost: 25, percentage: 10 },
      { name: 'Other', cost: 25, percentage: 10 },
    ],
  };

  return NextResponse.json(data);
}
