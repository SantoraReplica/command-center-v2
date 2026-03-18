import { Board } from '@/components/kanban/Board';
import { getDb } from '@/lib/db';

export default function Home() {
  const db = getDb();
  
  const cards = db.prepare(`
    SELECT id, title, owner, project, milestone, column, 
           estimated_hours as estimatedHours, 
           actual_hours as actualHours,
           blocked
    FROM kanban_cards 
    ORDER BY created_at DESC
  `).all();

  return (
    <main className="h-screen flex flex-col p-4">
      <header className="mb-4">
        <h1 className="text-2xl font-bold">Command Center v2</h1>
        <p className="text-muted-foreground">Productivity Hub</p>
      </header>
      <div className="flex-1 min-h-0">
        <Board cards={cards} />
      </div>
    </main>
  );
}
