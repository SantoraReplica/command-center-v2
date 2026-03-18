import { NextResponse } from 'next/server';
import { queryDatabase } from '@/lib/notion';

export async function GET() {
  const dbId = process.env.NOTION_TASKS_DB_ID?.trim();
  const hasToken = !!process.env.NOTION_TOKEN;
  
  try {
    if (!dbId) {
      return NextResponse.json({ error: 'NOTION_TASKS_DB_ID not set', hasToken });
    }
    
    const result = await queryDatabase(dbId);
    
    return NextResponse.json({
      dbId,
      hasToken,
      taskCount: result.results.length,
      firstTask: result.results[0] ? {
        id: result.results[0].id,
        title: (result.results[0] as { properties: { Name?: { title?: { plain_text: string }[] } } }).properties.Name?.title?.[0]?.plain_text
      } : null
    });
  } catch (error) {
    return NextResponse.json({
      dbId,
      hasToken,
      error: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}
