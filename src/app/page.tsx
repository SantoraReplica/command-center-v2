import { Board } from '@/components/kanban/Board';
import { BlockerPanel } from '@/components/blockers/BlockerPanel';
import { CostWidget } from '@/components/widgets/CostWidget';
import { getDb } from '@/lib/db';
import { syncFromNotion } from '@/lib/sync';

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

export default async function Home() {
  await syncFromNotion();
  
  const db = getDb();
  
  const cards = db.prepare(`
    SELECT id, title, owner, project, milestone, column, 
           estimated_hours as estimatedHours, 
           actual_hours as actualHours,
           blocked
    FROM kanban_cards 
    WHERE column != 'done' OR date(updated_at) > date('now', '-7 days')
    ORDER BY created_at DESC
  `).all() as Card[];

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
