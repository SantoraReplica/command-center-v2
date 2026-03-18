import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const db = getDb();
  
  db.prepare('UPDATE blockers SET resolved = 1 WHERE id = ?').run(params.id);
  
  return NextResponse.json({ success: true });
}
