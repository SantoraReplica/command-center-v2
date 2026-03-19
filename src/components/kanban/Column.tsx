'use client';

import { Droppable } from '@hello-pangea/dnd';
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
  isDragOver?: boolean;
  isDragging?: boolean;
}

export function Column({ title, id, cards, isDragOver, isDragging }: ColumnProps) {
  return (
    <div className={`flex flex-col w-[280px] min-w-[280px] rounded-xl p-3 h-full transition-colors duration-200 ${
      isDragOver 
        ? 'bg-[#dbeafe] ring-2 ring-[#2563eb] ring-inset' 
        : 'bg-[#f0f0f0]'
    }`}>
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#e5e5e5]">
        <h3 className="font-semibold text-sm text-[#1a1a1a]">{title}</h3>
        <span className="text-xs text-[#737373] bg-white px-2.5 py-0.5 rounded-full font-medium">
          {cards.length}
        </span>
      </div>
      
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div 
            className={`flex-1 overflow-y-auto min-h-[100px] rounded-lg transition-all duration-200 ${
              snapshot.isDraggingOver 
                ? 'bg-[#bfdbfe]' 
                : isDragging 
                  ? 'bg-[#f5f5f5]' 
                  : ''
            } ${cards.length === 0 ? 'flex items-center justify-center' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {cards.length === 0 ? (
              <div className="text-center p-6">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-full border-2 border-dashed flex items-center justify-center transition-colors ${
                  snapshot.isDraggingOver 
                    ? 'bg-[#2563eb]/10 border-[#2563eb]' 
                    : 'bg-[#f0f0f0] border-[#d4d4d4]'
                }`}>
                  <span className={`text-xl transition-colors ${
                    snapshot.isDraggingOver ? 'text-[#2563eb]' : 'text-[#a3a3a3]'
                  }`}>
                    +
                  </span>
                </div>
                <p className={`text-xs font-medium transition-colors ${
                  snapshot.isDraggingOver ? 'text-[#2563eb]' : 'text-[#a3a3a3]'
                }`}>
                  {snapshot.isDraggingOver ? 'Drop here' : 'Drop cards here'}
                </p>
              </div>
            ) : (
              cards.map((card, index) => (
                <Card key={card.id} {...card} index={index} />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
