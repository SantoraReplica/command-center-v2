'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Server, Activity, CheckCircle, AlertCircle, Clock } from 'lucide-react';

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

interface SystemHealthPanelProps {
  agents: AgentStatus[];
  cronJobs: CronJob[];
}

const StatusIcon = ({ status }: { status: AgentStatus['status'] }) => {
  switch (status) {
    case 'healthy':
      return <CheckCircle className="w-4 h-4 text-[#16a34a]" />;
    case 'warning':
      return <AlertCircle className="w-4 h-4 text-[#ca8a04]" />;
    case 'error':
      return <AlertCircle className="w-4 h-4 text-[#dc2626]" />;
    case 'placeholder':
      return <Clock className="w-4 h-4 text-[#a3a3a3]" />;
  }
};

const StatusBadge = ({ status }: { status: AgentStatus['status'] }) => {
  switch (status) {
    case 'healthy':
      return <Badge variant="default" className="bg-[#dcfce7] text-[#16a34a] hover:bg-[#dcfce7] text-xs">✓</Badge>;
    case 'warning':
      return <Badge variant="secondary" className="bg-[#fef9c3] text-[#ca8a04] hover:bg-[#fef9c3] text-xs">⚠</Badge>;
    case 'error':
      return <Badge variant="destructive" className="text-xs">✕</Badge>;
    case 'placeholder':
      return <Badge variant="outline" className="text-[#a3a3a3] text-xs">○</Badge>;
  }
};

export function SystemHealthPanel({ agents, cronJobs }: SystemHealthPanelProps) {
  const [showAllAgents, setShowAllAgents] = useState(false);
  const [showAllJobs, setShowAllJobs] = useState(false);

  const displayedAgents = showAllAgents ? agents : agents.slice(0, 6);
  const displayedJobs = showAllJobs ? cronJobs : cronJobs.slice(0, 4);

  const healthyCount = agents.filter(a => a.status === 'healthy').length;
  const warningCount = agents.filter(a => a.status === 'warning').length;
  const errorCount = agents.filter(a => a.status === 'error').length;

  const cronHealthy = cronJobs.filter(c => c.status === 'healthy').length;
  const cronWarning = cronJobs.filter(c => c.status === 'warning').length;
  const cronError = cronJobs.filter(c => c.status === 'error').length;

  return (
    <div className="space-y-4">
      {/* Agent Status */}
      <Card className="bg-white border-[#e5e5e5] shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#737373] flex items-center gap-2">
              <Server className="w-4 h-4" />
              Agent Status
            </CardTitle>
            <div className="flex gap-1">
              <Badge variant="default" className="bg-[#dcfce7] text-[#16a34a] text-xs">{healthyCount}</Badge>
              {warningCount > 0 && <Badge variant="secondary" className="bg-[#fef9c3] text-[#ca8a04] text-xs">{warningCount}</Badge>}
              {errorCount > 0 && <Badge variant="destructive" className="text-xs">{errorCount}</Badge>}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 pt-0">
          {displayedAgents.map((agent) => (
            <div 
              key={agent.name} 
              className="flex items-center justify-between py-2.5 px-2 -mx-2 rounded-lg border-b border-[#f0f0f0] last:border-0 hover:bg-[#f8f8f8] transition-colors group"
              title={agent.issue}
            >
              <div className="flex items-center gap-2">
                <StatusIcon status={agent.status} />
                <div className="flex flex-col">
                  <span className="font-medium text-sm text-[#1a1a1a]">{agent.name}</span>
                  <span className="text-xs text-[#a3a3a3]">{agent.version}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {agent.lines && (
                  <span className="text-xs text-[#a3a3a3]">{agent.lines} lines</span>
                )}
                <StatusBadge status={agent.status} />
              </div>
            </div>
          ))}
          {agents.length > 6 && (
            <button
              onClick={() => setShowAllAgents(!showAllAgents)}
              className="w-full text-xs text-[#2563eb] hover:text-[#1d4ed8] py-2 mt-1"
            >
              {showAllAgents ? 'Show less' : `+${agents.length - 6} more`}
            </button>
          )}
        </CardContent>
      </Card>

      {/* Cron Health */}
      <Card className="bg-white border-[#e5e5e5] shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#737373] flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Cron Jobs ({cronJobs.length})
            </CardTitle>
            <div className="flex gap-1">
              <Badge variant="default" className="bg-[#dcfce7] text-[#16a34a] text-xs">{cronHealthy}</Badge>
              {cronWarning > 0 && <Badge variant="secondary" className="bg-[#fef9c3] text-[#ca8a04] text-xs">{cronWarning}</Badge>}
              {cronError > 0 && <Badge variant="destructive" className="text-xs">{cronError}</Badge>}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 pt-0">
          {displayedJobs.map((job) => (
            <div 
              key={job.name} 
              className="flex items-center justify-between py-2.5 px-2 -mx-2 rounded-lg border-b border-[#f0f0f0] last:border-0 hover:bg-[#f8f8f8] transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${
                  job.status === 'healthy' ? 'bg-[#16a34a]' :
                  job.status === 'warning' ? 'bg-[#ca8a04]' : 'bg-[#dc2626]'
                }`} />
                <span className="text-sm text-[#1a1a1a] truncate max-w-[140px]">{job.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {job.lastRun && (
                  <span className="text-xs text-[#a3a3a3]">{job.lastRun}</span>
                )}
                {job.errors && job.errors > 0 && (
                  <Badge variant="destructive" className="text-xs">{job.errors}</Badge>
                )}
              </div>
            </div>
          ))}
          {cronJobs.length > 4 && (
            <button
              onClick={() => setShowAllJobs(!showAllJobs)}
              className="w-full text-xs text-[#2563eb] hover:text-[#1d4ed8] py-2 mt-1"
            >
              {showAllJobs ? 'Show less' : `+${cronJobs.length - 4} more`}
            </button>
          )}
        </CardContent>
      </Card>

      {/* Doc Drift Alert */}
      <Card className="bg-white border-[#e5e5e5] shadow-sm border-l-4 border-l-[#ca8a04]">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
            🚨 Doc Drift
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div className="bg-[#fef9c3] border border-[#ca8a04]/20 rounded-lg p-3">
            <p className="text-sm font-medium text-[#1a1a1a] mb-1">ACTIVE_FOCUS.md</p>
            <p className="text-xs text-[#525252]">Claims STUDIO is blocked on docs</p>
            <p className="text-xs text-[#ca8a04] mt-1">Reality: Working implementation exists</p>
          </div>
          <div className="bg-[#dcfce7] border border-[#16a34a]/20 rounded-lg p-3">
            <p className="text-sm font-medium text-[#1a1a1a] mb-1">AGENT_OBJECTIVES.md</p>
            <p className="text-xs text-[#525252]">All 11 agents documented</p>
            <p className="text-xs text-[#16a34a] mt-1">✓ In sync with reality</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
