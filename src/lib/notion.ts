const NOTION_API_BASE = 'https://api.notion.com/v1';

function getHeaders() {
  const token = process.env.NOTION_TOKEN?.trim();
  if (!token) {
    throw new Error('NOTION_TOKEN not set');
  }
  return {
    'Authorization': `Bearer ${token}`,
    'Notion-Version': '2022-06-28',
    'Content-Type': 'application/json',
  };
}

export async function getDatabase(databaseId: string) {
  const res = await fetch(`${NOTION_API_BASE}/databases/${databaseId}`, {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to get database: ${res.status}`);
  return res.json();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function queryDatabase(databaseId: string, filter?: any) {
  const res = await fetch(`${NOTION_API_BASE}/databases/${databaseId}/query`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(filter ? { filter } : {}),
  });
  if (!res.ok) throw new Error(`Failed to query database: ${res.status}`);
  return res.json();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createPage(databaseId: string, properties: any) {
  const res = await fetch(`${NOTION_API_BASE}/pages`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      parent: { database_id: databaseId },
      properties,
    }),
  });
  if (!res.ok) throw new Error(`Failed to create page: ${res.status}`);
  return res.json();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updatePage(pageId: string, properties: any) {
  const res = await fetch(`${NOTION_API_BASE}/pages/${pageId}`, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ properties }),
  });
  if (!res.ok) throw new Error(`Failed to update page: ${res.status}`);
  return res.json();
}
