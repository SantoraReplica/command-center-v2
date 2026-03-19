import { NextResponse } from 'next/server';
import { queryDatabase } from '@/lib/notion';

const NOTION_TASKS_DB = process.env.NOTION_TASKS_DB_ID?.trim();

interface Card {
  id: string;
  title: string;
  owner: string;
  project: string;
  milestone?: string;
  column: string;
  estimatedHours?: number;
  actualHours?: number;
  blocked?: boolean;
}

export async function GET() {
  try {
    if (!NOTION_TASKS_DB) {
      console.warn('NOTION_TASKS_DB_ID not set');
      return NextResponse.json({ cards: [] });
    }

    const response = await queryDatabase(NOTION_TASKS_DB);
    
    const cards: Card[] = response.results.map((page: { id: string; properties: Record<string, unknown> }) => {
      const p = page.properties;
      const titleProp = p.Name as { title?: { plain_text: string }[] } | undefined;
      const statusProp = p.Status as { select?: { name: string } } | undefined;
      const ownerProp = p.Owner as { select?: { name: string } } | undefined;
      const projectProp = p.Project as { select?: { name: string } } | undefined;
      const milestoneProp = p.Milestone as { select?: { name: string } } | undefined;
      const estHoursProp = p['Estimated Hours'] as { number?: number } | undefined;
      const actualHoursProp = p['Actual Hours'] as { number?: number } | undefined;
      const blockedProp = p.Blocked as { checkbox?: boolean } | undefined;
      
      return {
        id: page.id,
        title: titleProp?.title?.[0]?.plain_text || 'Untitled',
        owner: ownerProp?.select?.name || 'unassigned',
        project: projectProp?.select?.name || 'general',
        milestone: milestoneProp?.select?.name,
        column: (statusProp?.select?.name || 'backlog').toLowerCase().replace(' ', '-'),
        estimatedHours: estHoursProp?.number,
        actualHours: actualHoursProp?.number,
        blocked: blockedProp?.checkbox || false,
      };
    });

    return NextResponse.json({ cards });
  } catch (error) {
    console.error('Failed to fetch from Notion:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cards', details: (error as Error).message },
      { status: 500 }
    );
  }
}
