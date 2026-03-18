'use client';

import { Draggable } from '@hello-pangea/dnd';
import { Card as UICard, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <UICard className={`mb-3 cursor-pointer hover:shadow-md transition-shadow ${blocked ? 'border-red-500 bg-red-50' : ''}`}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <h4 className="text-sm font-medium leading-tight">{title}</h4>
                <Badge variant={priority === 'P0' ? 'destructive' : priority === 'P1' ? 'default' : 'secondary'}>
                  {priority}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 mb-2">
                <span>👤 {owner}</span>
                <span>📁 {project}</span>
                {milestone && <span>🏁 {milestone}</span>}
              </div>
              {estimatedHours && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>⏱️ {actualHours || 0}h / {estimatedHours}h</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
              {blocked && (
                <div className="mt-2 text-red-600 font-medium">
                  ⚠️ Blocked
                </div>
              )}
            </CardContent>
          </UICard>
        </div>
      )}
    </Draggable>
  );
}
