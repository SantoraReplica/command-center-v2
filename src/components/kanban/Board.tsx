'use client';

import { Column } from './Column';

const COLUMNS = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'ready', title: 'Ready' },
  { id: 'designing', title: 'Designing' },
  { id: 'building', title: 'Building' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
];

interface BoardProps {
  cards: Array<{
    id: string;
    title: string;
    owner: string;
    project: string;
    milestone?: string;
    column: string;
    estimatedHours?: number;
    actualHours?: number;
    blocked?: boolean;
  }>;
}

export function Board({ cards }: BoardProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 h-full">
      {COLUMNS.map((column) => (
        <Column
          key={column.id}
          title={column.title}
          id={column.id}
          cards={cards.filter((c) => c.column === column.id)}
        />
      ))}
    </div>
  );
}
