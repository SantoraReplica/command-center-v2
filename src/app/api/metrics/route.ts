import { NextResponse } from 'next/server';
import { queryDatabase } from '@/lib/notion';

export const dynamic = 'force-dynamic';

const NOTION_TASKS_DB = process.env.NOTION_TASKS_DB_ID?.trim();

export async function GET() {
  if (!NOTION_TASKS_DB) {
    return NextResponse.json({
      today: { cost: 0, hours: 0 },
      month: { cost: 0, budget: 500, percentage: 0 },
      accuracy: 100
    });
  }

  try {
    const response = await queryDatabase(NOTION_TASKS_DB);
    
    let totalActualHours = 0;
    let totalEstimatedHours = 0;
    let completedTasks = 0;
    
    for (const page of response.results) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const p = (page as any).properties;
      const actual = p['Actual Hours']?.number;
      const estimated = p['Estimated Hours']?.number;
      const status = p['Status']?.select?.name;
      
      if (actual) totalActualHours += actual;
      if (estimated) totalEstimatedHours += estimated;
      if (status === 'Done') completedTasks++;
    }
    
    // Calculate accuracy: how close were estimates to actuals
    let accuracy = 100;
    if (totalActualHours > 0 && totalEstimatedHours > 0) {
      const ratio = totalEstimatedHours / totalActualHours;
      // Accuracy is good if ratio is close to 1 (estimates = actuals)
      accuracy = Math.round(Math.min(ratio, 1 / ratio) * 100);
    }
    
    // Rough cost estimate: $50/hour
    const hourlyRate = 50;
    const monthCost = totalActualHours * hourlyRate;
    const budget = 500;
    
    return NextResponse.json({
      today: { cost: 0, hours: 0 }, // Would need time_entries table for daily tracking
      month: { 
        cost: monthCost, 
        budget, 
        percentage: Math.min(Math.round((monthCost / budget) * 100), 100) 
      },
      accuracy
    });
  } catch (error) {
    console.error('Metrics error:', error);
    return NextResponse.json({
      today: { cost: 0, hours: 0 },
      month: { cost: 0, budget: 500, percentage: 0 },
      accuracy: 100
    });
  }
}
