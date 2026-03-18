'use client';

import { useState } from 'react';
import { BlockerItem } from './BlockerItem';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

interface Blocker {
  id: string;
  type: string;
  message: string;
  translatedError?: string;
  suggestedFix?: string;
  createdAt: string;
}

interface BlockerPanelProps {
  initialBlockers: Blocker[];
}

export function BlockerPanel({ initialBlockers }: BlockerPanelProps) {
  const [blockers, setBlockers] = useState(initialBlockers);

  const handleResolve = async (id: string) => {
    await fetch(`/api/blockers/${id}/resolve`, { method: 'POST' });
    setBlockers(blockers.filter(b => b.id !== id));
  };

  if (blockers.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <AlertTriangle className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p>No blockers detected</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Active Blockers ({blockers.length})</h3>
        <Button size="sm" variant="outline">Refresh</Button>
      </div>
      {blockers.map((blocker) => (
        <BlockerItem
          key={blocker.id}
          {...blocker}
          onResolve={handleResolve}
        />
      ))}
    </div>
  );
}
