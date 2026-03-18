import { db } from './db';
import { notion, queryDatabase } from './notion';

const NOTION_TASKS_DB = process.env.NOTION_TASKS_DB_ID;

export async function syncFromNotion() {
  if (!NOTION_TASKS_DB) {
    console.warn('NOTION_TASKS_DB_ID not set, skipping sync');
    return;
  }

  if (!process.env.NOTION_TOKEN) {
    console.warn('NOTION_TOKEN not set, skipping sync');
    return;
  }

  try {
    const response = await queryDatabase(NOTION_TASKS_DB);

  for (const page of response.results) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const properties = page.properties as any;
    
    const card = {
      id: page.id,
      title: properties.Name?.title?.[0]?.plain_text || 'Untitled',
      description: properties.Description?.rich_text?.[0]?.plain_text || '',
      owner: properties.Owner?.select?.name || 'unassigned',
      project: properties.Project?.select?.name || 'general',
      milestone: properties.Milestone?.select?.name || null,
      column: (properties.Status?.select?.name || 'backlog').toLowerCase().replace(' ', '-'),
      notion_page_id: page.id,
      source: 'notion',
    };

    const stmt = db.prepare(`
      INSERT INTO kanban_cards (id, title, description, owner, project, milestone, column, notion_page_id, source)
      VALUES (@id, @title, @description, @owner, @project, @milestone, @column, @notion_page_id, @source)
      ON CONFLICT(id) DO UPDATE SET
        title = excluded.title,
        description = excluded.description,
        owner = excluded.owner,
        project = excluded.project,
        milestone = excluded.milestone,
        column = excluded.column,
        updated_at = CURRENT_TIMESTAMP
    `);
    
    stmt.run(card);
  }

  db.prepare(`
    INSERT INTO sync_state (id, last_notion_sync)
    VALUES (1, CURRENT_TIMESTAMP)
    ON CONFLICT(id) DO UPDATE SET last_notion_sync = excluded.last_notion_sync
  `).run();

    console.log(`Synced ${response.results.length} tasks from Notion`);
  } catch (error) {
    console.error('Notion sync failed:', error);
    // Don't throw - let page render with local data
  }
}

export async function syncToNotion(cardId: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const card = db.prepare('SELECT * FROM kanban_cards WHERE id = ?').get(cardId) as any;
  if (!card || !card.notion_page_id) return;

  await notion.pages.update({
    page_id: card.notion_page_id,
    properties: {
      Status: {
        select: { name: card.column.replace('-', ' ') }
      }
    }
  });
}
