'use client';

import { Draggable } from '@hello-pangea/dnd';
import { User, Folder, Flag, Clock, AlertCircle } from 'lucide-react';

interface CardProps {
  id: string;
  title: string;
  owner: string;
  project: string;
  milestone?: string;
  estimatedHours?: number;
  actualHours?: number;
  blocked?: boolean;
  priority?: 'P0' | 'P1' | 'P2';
  index: number;
}

const priorityStyles = {
  P0: 'bg-[#fee2e2] text-[#dc2626] border-[#dc2626]/20',
  P1: 'bg-[#fef9c3] text-[#ca8a04] border-[#ca8a04]/20',
  P2: 'bg-[#f0f0f0] text-[#525252] border-[#e5e5e5]',
};

export function Card({
  id,
  title,
  owner,
  project,
  milestone,
  estimatedHours,
  actualHours,
  blocked,
  priority = 'P2',
  index
}: CardProps) {
  const progress = estimatedHours && actualHours 
    ? Math.min(100, Math.round((actualHours / estimatedHours) * 100))
    : 0;

  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            mb-3 p-4 bg-white rounded-xl border cursor-grab
            ${blocked ? 'border-l-[3px] border-l-[#dc2626] border-[#e5e5e5]' : 'border-[#e5e5e5]'}
            ${snapshot.isDragging ? 'shadow-xl rotate-1 scale-[1.02] ring-2 ring-[#2563eb]/20' : 'shadow-sm hover:shadow-lg hover:border-[#2563eb]/50'}
            transition-all duration-200 ease-out
          `}
        >
          {/* Header: Title + Priority */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4 className="text-sm font-medium text-[#1a1a1a] leading-snug flex-1">{title}</h4>
            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${priorityStyles[priority]}`}>
              {priority}
            </span>
          </div>
          
          {/* Meta: Owner, Project, Milestone */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#737373] mb-3">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span>{owner}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <Folder className="w-3 h-3" />
              <span>{project}</span>
            </div>
            
            {milestone && (
              <div className="flex items-center gap-1">
                <Flag className="w-3 h-3" />
                <span>{milestone}</span>
              </div>
            )}
          </div>
          
          {/* Time tracking */}
          {estimatedHours && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <div className="flex items-center gap-1 text-[#737373]">
                  <Clock className="w-3 h-3" />
                  <span>{actualHours || 0}h / {estimatedHours}h</span>
                </div>
                <span className={`font-medium ${
                  progress > 100 ? 'text-[#dc2626]' : 
                  progress > 80 ? 'text-[#ca8a04]' : 'text-[#16a34a]'
                }`}>
                  {progress}%
                </span>
              </div>
              
              <div className="h-1.5 bg-[#f0f0f0] rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all ${
                    progress === 0 ? 'bg-[#e5e5e5]' :
                    progress > 100 ? 'bg-[#dc2626]' : 
                    progress > 80 ? 'bg-[#ca8a04]' : 'bg-[#2563eb]'
                  }`}
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
            </div>
          )}
          
          {/* Blocked indicator */}
          {blocked && (
            <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#dc2626] bg-[#fee2e2] px-2 py-1.5 rounded">
              <AlertCircle className="w-3.5 h-3.5" />
              Blocked
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
