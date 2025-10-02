'use client';

import { MultiAgent } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2, Edit, Brain } from 'lucide-react';
import { formatNumber } from '@/lib/utils';

interface AgentCardProps {
  agent: MultiAgent;
  onDelete: (id: string) => void;
  onEdit?: (id: string) => void;
}

const SPECIALTY_ICONS: Record<string, string> = {
  research: '🔍',
  data: '📊',
  security: '🔒',
  performance: '⚡',
  documentation: '📝',
  quality: '✅',
};

export function AgentCard({ agent, onDelete, onEdit }: AgentCardProps) {
  const icon = SPECIALTY_ICONS[agent.specialty] || '🤖';

  return (
    <Card
      className="bg-slate-800 border-slate-700 p-4 hover:border-slate-600 transition-colors"
      style={{ borderLeft: `4px solid ${agent.color}` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <div>
            <h4 className="text-white font-semibold">{agent.name}</h4>
            <Badge variant="outline" className="text-xs capitalize mt-1">
              {agent.specialty}
            </Badge>
          </div>
        </div>
        <div className="flex gap-1">
          {onEdit && (
            <button
              onClick={() => onEdit(agent.id)}
              className="p-1 hover:bg-slate-700 rounded transition-colors"
              title="Edit agent"
            >
              <Edit className="w-4 h-4 text-slate-400 hover:text-white" />
            </button>
          )}
          <button
            onClick={() => onDelete(agent.id)}
            className="p-1 hover:bg-slate-700 rounded transition-colors"
            title="Delete agent"
          >
            <Trash2 className="w-4 h-4 text-red-400 hover:text-red-300" />
          </button>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-slate-400">Initial Context:</span>
          <span className="text-white font-medium">
            {formatNumber(agent.initialContextTokens)} tokens
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-400">System Prompt:</span>
          <span className="text-white">
            {formatNumber(agent.systemPromptTokens)}t
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-400">Tools:</span>
          <span className="text-white">
            {agent.selectedToolIds.length} ({formatNumber(agent.toolsTokens)}t)
          </span>
        </div>

        {agent.commands.length > 0 && (
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Commands:</span>
            <span className="text-white">{agent.commands.length}</span>
          </div>
        )}
      </div>

      {agent.execution && (
        <div className="mt-3 pt-3 border-t border-slate-700">
          <div className="text-xs text-slate-400 mb-2">Execution Results</div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Peak Context:</span>
              <span className="text-yellow-400">
                {formatNumber(agent.execution.peakContextTokens)}t
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Output:</span>
              <span className="text-green-400">
                {formatNumber(agent.execution.outputTokens)}t
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Compression:</span>
              <span className="text-purple-400 font-semibold">
                {agent.execution.compressionRatio.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {agent.description && (
        <p className="mt-3 text-xs text-slate-400 italic border-t border-slate-700 pt-2">
          {agent.description}
        </p>
      )}
    </Card>
  );
}
