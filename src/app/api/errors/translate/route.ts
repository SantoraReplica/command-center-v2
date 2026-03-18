import { NextRequest, NextResponse } from 'next/server';
import { translateError } from '@/lib/error-translator';
import { getDb } from '@/lib/db';

export async function POST(request: NextRequest) {
  const { rawError, source, createBlocker = true } = await request.json();
  
  const translation = translateError(rawError);
  
  if (createBlocker) {
    const db = getDb();
    const id = `error-${Date.now()}`;
    
    db.prepare(`
      INSERT INTO blockers (id, type, source, message, raw_error, translated_error, suggested_fix)
      VALUES (?, 'error', ?, ?, ?, ?, ?)
    `).run(id, source || 'unknown', rawError.substring(0, 200), rawError, translation.translation, translation.suggestedFix);
  }
  
  return NextResponse.json(translation);
}
