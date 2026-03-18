import { Client } from '@notionhq/client';

export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

export async function getDatabase(databaseId: string) {
  return notion.databases.retrieve({ database_id: databaseId });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function queryDatabase(databaseId: string, filter?: any) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (notion as any).databases.query({
    database_id: databaseId,
    filter,
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createPage(databaseId: string, properties: any) {
  return notion.pages.create({
    parent: { database_id: databaseId },
    properties,
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updatePage(pageId: string, properties: any) {
  return notion.pages.update({
    page_id: pageId,
    properties,
  });
}
