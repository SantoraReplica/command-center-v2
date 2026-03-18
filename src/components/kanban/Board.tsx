'use client';

import { useState } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Column } from './Column';

const COLUMNS = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'ready', title: 'Ready' },
  { id: 'designing', title: 'Designing' },
  { id: 'building', title: 'Building' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
];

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

interface BoardProps {
  initialCards: Card[];
}

export function Board({ initialCards }: BoardProps) {
  const [cards, setCards] = useState(initialCards);

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;
    
    const { draggableId, destination } = result;
    const newColumn = destination.droppableId;
    
    setCards(cards.map(c => 
      c.id === draggableId ? { ...c, column: newColumn } : c
    ));
    
    await fetch(`/api/cards/${draggableId}/move`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ column: newColumn })
    });
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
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
    </DragDropContext>
  );
}
