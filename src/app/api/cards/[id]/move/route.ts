import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { column } = await request.json();
  const db = getDb();
  
  db.prepare(`
    UPDATE kanban_cards 
    SET column = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(column, params.id);
  
  return NextResponse.json({ success: true });
}
