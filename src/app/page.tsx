'use client';

import { useState, useEffect } from 'react';
import { Board } from '@/components/kanban/Board';
import { SystemHealthPanel } from '@/components/system/SystemHealthPanel';
import { RealCostWidget } from '@/components/system/RealCostWidget';
import { NewTaskModal } from '@/components/tasks/NewTaskModal';
import { RefreshCw, Activity, Plus } from 'lucide-react';
import { toast } from 'sonner';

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

interface AgentStatus {
  name: string;
  version: string;
  status: 'healthy' | 'warning' | 'error' | 'placeholder';
  lines?: number;
  issue?: string;
}

interface CronJob {
  name: string;
  status: 'healthy' | 'warning' | 'error';
  lastRun?: string;
  errors?: number;
}

const AGENTS: AgentStatus[] = [
  { name: 'FORGE', version: 'v2.0', status: 'healthy', lines: 676 },
  { name: 'PM', version: 'v2.0', status: 'healthy', lines: 520 },
  { name: 'HERALD', version: 'v2.0', status: 'healthy', lines: 620 },
  { name: 'LEDGER', version: 'v2.0', status: 'healthy', lines: 580 },
  { name: 'STRATEGIST', version: 'v2.0', status: 'healthy', lines: 560 },
  { name: 'STUDIO', version: 'v2.0', status: 'warning', lines: 1253, issue: 'Docs say blocked, but working' },
  { name: 'SCOUT', version: 'v0.1', status: 'placeholder', lines: 180, issue: 'Not triggered' },
  { name: 'DESIGN_AUDIT', version: 'v2.0', status: 'warning', lines: 480, issue: 'Vision stub' },
  { name: 'INFRA', version: 'v0.1', status: 'placeholder', lines: 250, issue: 'Spec only' },
  { name: 'MAESTRO', version: 'v1.0', status: 'healthy', lines: 320 },
  { name: 'RESEARCHER', version: 'v2.0', status: 'healthy', lines: 890 },
];

const CRON_JOBS: CronJob[] = [
  { name: 'HERALD Notion Outbox', status: 'healthy', lastRun: '2 min ago' },
  { name: 'Daily Brief Generator', status: 'error', errors: 3, lastRun: '6h ago' },
  { name: 'Archive Watch', status: 'healthy', lastRun: '1h ago' },
  { name: 'Dashboard Redeploy', status: 'healthy', lastRun: '3h ago' },
  { name: 'Heartbeat 4h', status: 'healthy', lastRun: '1h ago' },
  { name: 'Night Build', status: 'warning', lastRun: '12h ago' },
];

export default function Home() {
  const [cards, setCards] = useState<Card[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch cards from API on mount
  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/cards');
      if (response.ok) {
        const data = await response.json();
        setCards(data.cards || []);
      } else {
        toast.error('Failed to load tasks');
      }
    } catch (error) {
      console.error('Failed to fetch cards:', error);
      toast.error('Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTaskCreated = () => {
    toast.success('Task created! Refreshing board...');
    // Refresh the page to get updated data
    window.location.reload();
  };

  const healthyCount = AGENTS.filter(a => a.status === 'healthy').length;
  const warningCount = AGENTS.filter(a => a.status === 'warning').length;
  const errorCount = AGENTS.filter(a => a.status === 'error').length;
  const totalCount = AGENTS.length;

  return (
    <main className="h-screen flex flex-col bg-[#fafafa]">
      {/* Header */}
      <header className="bg-white border-b border-[#e5e5e5] px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-[#2563eb]" />
            <h1 className="text-xl font-bold text-[#1a1a1a]">Command Center</h1>
          </div>
          <div className="h-6 w-px bg-[#e5e5e5]" />
          <div className="flex items-center gap-2 text-sm">
            <span className="text-[#737373]">Agents:</span>
            <span className="font-medium text-[#16a34a]">{healthyCount} healthy</span>
            {warningCount > 0 && (
              <span className="font-medium text-[#ca8a04]">• {warningCount} warning</span>
            )}
            {errorCount > 0 && (
              <span className="font-medium text-[#dc2626]">• {errorCount} error</span>
            )}
            <span className="text-[#a3a3a3]">/ {totalCount} total</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-lg transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            New Task
          </button>
          <span className="text-sm text-[#737373]">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'short', 
              month: 'short', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
          <button 
            onClick={() => window.location.reload()}
            className="p-2 hover:bg-[#f5f5f5] rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4 text-[#737373]" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - System Health */}
        <aside className="w-[320px] bg-[#f5f5f5] border-r border-[#e5e5e5] overflow-y-auto p-4 space-y-4">
          <SystemHealthPanel agents={AGENTS} cronJobs={CRON_JOBS} />
        </aside>

        {/* Center - Kanban */}
        <section className="flex-1 overflow-x-auto overflow-y-hidden p-6 bg-[#fafafa]">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="flex items-center gap-3 text-[#737373]">
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Loading tasks...</span>
              </div>
            </div>
          ) : (
            <Board initialCards={cards} />
          )}
        </section>

        {/* Right Sidebar - Cost & Metrics */}
        <aside className="w-[280px] bg-[#f5f5f5] border-l border-[#e5e5e5] overflow-y-auto p-4 space-y-4">
          <RealCostWidget />
        </aside>
      </div>

      {/* New Task Modal */}
      <NewTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onTaskCreated={handleTaskCreated}
      />
    </main>
  );
}
