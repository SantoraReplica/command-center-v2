import { Client } from '@notionhq/client';

function getClient() {
  const token = process.env.NOTION_TOKEN?.trim();
  if (!token) {
    throw new Error('NOTION_TOKEN not set');
  }
  return new Client({ auth: token });
}

export async function getDatabase(databaseId: string) {
  return getClient().databases.retrieve({ database_id: databaseId });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function queryDatabase(databaseId: string, filter?: any) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (getClient() as any).databases.query({
    database_id: databaseId,
    filter,
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createPage(databaseId: string, properties: any) {
  return getClient().pages.create({
    parent: { database_id: databaseId },
    properties,
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updatePage(pageId: string, properties: any) {
  return getClient().pages.update({
    page_id: pageId,
    properties,
  });
}
