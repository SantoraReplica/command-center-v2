'use client';

import { Droppable } from '@hello-pangea/dnd';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from './Card';

interface ColumnProps {
  title: string;
  id: string;
  cards: Array<{
    id: string;
    title: string;
    owner: string;
    project: string;
    milestone?: string;
    estimatedHours?: number;
    actualHours?: number;
    blocked?: boolean;
  }>;
}

export function Column({ title, id, cards }: ColumnProps) {
  return (
    <div className="flex flex-col w-80 min-w-80 bg-muted/50 rounded-lg p-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">{title}</h3>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {cards.length}
        </span>
      </div>
      <Droppable droppableId={id}>
        {(provided) => (
          <ScrollArea 
            className="flex-1 -mx-1 px-1"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {cards.map((card, index) => (
              <Card key={card.id} {...card} index={index} />
            ))}
            {provided.placeholder}
          </ScrollArea>
        )}
      </Droppable>
    </div>
  );
}
