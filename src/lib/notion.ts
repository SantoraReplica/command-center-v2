import { Client } from '@notionhq/client';

export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

export async function getDatabase(databaseId: string) {
  return notion.databases.retrieve({ database_id: databaseId });
}

export async function queryDatabase(databaseId: string, filter?: any) {
  return notion.databases.query({
    database_id: databaseId,
    filter,
  });
}

export async function createPage(databaseId: string, properties: any) {
  return notion.pages.create({
    parent: { database_id: databaseId },
    properties,
  });
}

export async function updatePage(pageId: string, properties: any) {
  return notion.pages.update({
    page_id: pageId,
    properties,
  });
}
