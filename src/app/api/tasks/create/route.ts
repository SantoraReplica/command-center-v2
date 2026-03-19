import { NextRequest, NextResponse } from 'next/server';
import { createPage } from '@/lib/notion';

// Map column IDs to Notion status names
const COLUMN_TO_STATUS: Record<string, string> = {
  'backlog': 'Backlog',
  'ready': 'Ready',
  'designing': 'Designing',
  'building': 'Building',
  'review': 'Review',
  'done': 'Done',
};

const NOTION_TASKS_DB_ID = process.env.NOTION_TASKS_DB_ID?.trim();

export async function POST(request: NextRequest) {
  try {
    if (!NOTION_TASKS_DB_ID) {
      return NextResponse.json(
        { error: 'NOTION_TASKS_DB_ID not configured' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { title, description, status, priority, owner, estimatedHours } = body;

    // Validate required fields
    if (!title || !title.trim()) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }

    // Map column ID to Notion status name
    const notionStatus = COLUMN_TO_STATUS[status] || 'Backlog';

    // Build Notion properties
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const properties: Record<string, any> = {
      'Name': {
        title: [{ text: { content: title.trim() } }]
      },
      'Status': {
        select: { name: notionStatus }
      },
      'Priority': {
        select: { name: priority || 'P1' }
      },
      'Owner': {
        select: { name: owner || 'Santora' }
      },
    };

    // Add optional properties
    if (description?.trim()) {
      properties['Description'] = {
        rich_text: [{ text: { content: description.trim() } }]
      };
    }

    if (estimatedHours && !isNaN(Number(estimatedHours))) {
      properties['Estimated Hours'] = {
        number: Number(estimatedHours)
      };
    }

    // Create the page in Notion
    const result = await createPage(NOTION_TASKS_DB_ID, properties);

    return NextResponse.json({
      success: true,
      id: result.id,
      url: result.url,
    });

  } catch (error) {
    console.error('Failed to create task:', error);
    return NextResponse.json(
      { error: 'Failed to create task', details: (error as Error).message },
      { status: 500 }
    );
  }
}
