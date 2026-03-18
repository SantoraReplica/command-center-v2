import { Board } from '@/components/kanban/Board';
import { BlockerPanel } from '@/components/blockers/BlockerPanel';
import { CostWidget } from '@/components/widgets/CostWidget';
import { getDb } from '@/lib/db';
import { queryDatabase } from '@/lib/notion';

export const dynamic = 'force-dynamic';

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

interface Blocker {
  id: string;
  type: string;
  message: string;
  translatedError?: string;
  suggestedFix?: string;
  createdAt: string;
}

const NOTION_TASKS_DB = process.env.NOTION_TASKS_DB_ID?.trim();

async function getCardsFromNotion(): Promise<Card[]> {
  if (!NOTION_TASKS_DB) {
    console.warn('NOTION_TASKS_DB_ID not set');
    return [];
  }

  try {
    const response = await queryDatabase(NOTION_TASKS_DB);
    
    return response.results.map((page: { id: string; properties: Record<string, unknown> }) => {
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
  } catch (error) {
    console.error('Failed to fetch from Notion:', error);
    return [];
  }
}

export default async function Home() {
  // Fetch directly from Notion (SQLite cache doesn't persist on Vercel)
  const cards = await getCardsFromNotion();
  
  // Blockers still from SQLite (they're created locally)
  const db = getDb();
  const blockers = db.prepare(`
    SELECT id, type, message, translated_error as translatedError, 
           suggested_fix as suggestedFix, created_at as createdAt
    FROM blockers 
    WHERE resolved = 0
    ORDER BY created_at DESC
  `).all() as Blocker[];

  return (
    <main className="h-screen flex flex-col">
      <header className="border-b px-4 py-3 flex items-center justify-between bg-background">
        <div>
          <h1 className="text-xl font-bold">Command Center</h1>
          <p className="text-xs text-muted-foreground">
            Productivity Hub • {new Date().toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {cards.length} active tasks
          </span>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 border-r bg-muted/30 overflow-y-auto p-4">
          <BlockerPanel initialBlockers={blockers} />
        </aside>

        <section className="flex-1 overflow-x-auto p-4">
          <Board initialCards={cards} />
        </section>

        <aside className="w-64 border-l bg-muted/30 p-4 space-y-4">
          <CostWidget />
        </aside>
      </div>
    </main>
  );
}
