'use client';

import { useState, useCallback } from 'react';
import { DragDropContext, DropResult, DragStart, DragUpdate } from '@hello-pangea/dnd';
import { Column } from './Column';
import { toast } from 'sonner';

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
  const [draggingCardId, setDraggingCardId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);

  const handleDragStart = useCallback((start: DragStart) => {
    setDraggingCardId(start.draggableId);
  }, []);

  const handleDragUpdate = useCallback((update: DragUpdate) => {
    setDragOverColumn(update.destination?.droppableId || null);
  }, []);

  const handleDragEnd = async (result: DropResult) => {
    // Reset drag states
    setDraggingCardId(null);
    setDragOverColumn(null);
    
    if (!result.destination) return;
    
    const { draggableId, destination, source } = result;
    const newColumn = destination.droppableId;
    
    // Don't do anything if dropped in same place
    if (source.droppableId === newColumn && source.index === destination.index) {
      return;
    }
    
    // Store original state for potential revert
    const originalCards = [...cards];
    
    // Optimistically update local state
    setCards(cards.map(c => 
      c.id === draggableId ? { ...c, column: newColumn } : c
    ));
    
    // Show loading toast
    const toastId = toast.loading('Updating task status...');
    
    try {
      const response = await fetch(`/api/cards/${draggableId}/move`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ column: newColumn })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }
      
      await response.json();
      
      // Success toast
      toast.success(`Task moved to ${COLUMNS.find(c => c.id === newColumn)?.title}`, {
        id: toastId,
        duration: 2000,
      });
      
    } catch (error) {
      console.error('Failed to move card:', error);
      
      // Revert to original state
      setCards(originalCards);
      
      // Error toast
      toast.error('Failed to update task. Changes reverted.', {
        id: toastId,
        description: (error as Error).message,
        duration: 4000,
      });
    }
  };

  return (
    <DragDropContext 
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
      onDragUpdate={handleDragUpdate}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 h-full">
        {COLUMNS.map((column) => (
          <Column
            key={column.id}
            title={column.title}
            id={column.id}
            cards={cards.filter((c) => c.column === column.id)}
            isDragOver={dragOverColumn === column.id}
            isDragging={draggingCardId !== null}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
