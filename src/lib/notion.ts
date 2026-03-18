import { Client } from '@notionhq/client';

function getClient(): Client {
  const token = process.env.NOTION_TOKEN?.trim();
  if (!token) {
    throw new Error('NOTION_TOKEN not set');
  }
  return new Client({ auth: token });
}

export async function getDatabase(databaseId: string) {
  const client = getClient();
  return client.databases.retrieve({ database_id: databaseId });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function queryDatabase(databaseId: string, filter?: any) {
  const client = getClient();
  // databases.query exists at runtime but types may be outdated
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (client.databases as any).query({
    database_id: databaseId,
    filter,
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createPage(databaseId: string, properties: any) {
  const client = getClient();
  return client.pages.create({
    parent: { database_id: databaseId },
    properties,
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updatePage(pageId: string, properties: any) {
  const client = getClient();
  return client.pages.update({
    page_id: pageId,
    properties,
  });
}
