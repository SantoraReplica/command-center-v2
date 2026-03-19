import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { updatePage } from '@/lib/notion';

// Map column IDs to Notion status names
const COLUMN_TO_STATUS: Record<string, string> = {
  'backlog': 'Backlog',
  'ready': 'Ready',
  'designing': 'Designing',
  'building': 'Building',
  'review': 'Review',
  'done': 'Done',
};

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { column } = await request.json();
    const cardId = params.id;
    
    // Validate column
    if (!COLUMN_TO_STATUS[column]) {
      return NextResponse.json(
        { error: `Invalid column: ${column}` },
        { status: 400 }
      );
    }

    // Update local SQLite database
    const db = getDb();
    db.prepare(`
      UPDATE kanban_cards 
      SET column = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(column, cardId);
    
    // Sync to Notion - update the Status property
    const notionStatus = COLUMN_TO_STATUS[column];
    await updatePage(cardId, {
      'Status': {
        select: { name: notionStatus }
      }
    });
    
    return NextResponse.json({ success: true, status: notionStatus });
  } catch (error) {
    console.error('Failed to move card:', error);
    return NextResponse.json(
      { error: 'Failed to update card status', details: (error as Error).message },
      { status: 500 }
    );
  }
}
