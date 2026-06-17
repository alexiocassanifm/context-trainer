'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Brain } from 'lucide-react';
import { useSimulatorStore } from '@/store/simulator-store';
import { AGENT_SPECIALTIES, getSpecialtyById } from '@/lib/action-library';
import { getLocalizedToolLibrarySync } from '@/lib/localized-data';
import { formatNumber } from '@/lib/utils';
import { AgentCard } from './AgentCard';
import { useLocale } from 'next-intl';

export function AgentConfigPanel() {
  const locale = useLocale();

  // Carica tools localizzati
  const TOOL_LIBRARY = useMemo(
    () => getLocalizedToolLibrarySync(locale),
    [locale]
  );
  const { multiAgents, createMultiAgent, deleteMultiAgent, executeMultiAgents, currentExecution } =
    useSimulatorStore();

  const [isCreating, setIsCreating] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState('research');
  const [agentName, setAgentName] = useState('');
  const [selectedTools, setSelectedTools] = useState<string[]>([]);

  const handleCreate = () => {
    if (!agentName.trim()) return;

    const specialty = getSpecialtyById(selectedSpecialty);
    if (!specialty) return;

    // Generate system prompt
    const systemPrompt = `You are a ${specialty.name}. ${specialty.description}. Analyze the provided context and extract key insights relevant to your specialty.`;
    const systemPromptTokens = Math.ceil(systemPrompt.length / 4); // Rough estimate

    // Calculate tool tokens
    const toolsTokens = selectedTools.length * 200; // Average 200 tokens per tool

    createMultiAgent({
      name: agentName,
      specialty: selectedSpecialty,
      description: specialty.description,
      color: specialty.color,
      systemPrompt,
      systemPromptTokens,
      selectedToolIds: selectedTools,
      toolsTokens,
      commands: [],
      initialContextTokens: systemPromptTokens + toolsTokens,
    });

    // Reset form
    setAgentName('');
    setSelectedTools([]);
    setIsCreating(false);
  };

  const handleToggleTool = (toolId: string) => {
    setSelectedTools((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    );
  };

  const canExecute = multiAgents.length >= 1 && !currentExecution;

  return (
    <div className="space-y-4">
      {/* Agent List */}
      {multiAgents.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          {multiAgents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} onDelete={deleteMultiAgent} />
          ))}
        </div>
      )}

      {/* Create Agent Button */}
      {!isCreating && (
        <Button
          onClick={() => setIsCreating(true)}
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Specialized Agent
        </Button>
      )}

      {/* Creation Form */}
      {isCreating && (
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Brain className="w-5 h-5" />
              Create New Agent
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm text-slate-300 mb-2">Agent Name</label>
              <input
                type="text"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                placeholder="e.g., Technical Researcher"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Specialty */}
            <div>
              <label className="block text-sm text-slate-300 mb-2">Specialty</label>
              <div className="grid grid-cols-2 gap-2">
                {AGENT_SPECIALTIES.map((spec) => (
                  <button
                    key={spec.id}
                    onClick={() => setSelectedSpecialty(spec.id)}
                    className={`p-3 rounded border transition-all ${
                      selectedSpecialty === spec.id
                        ? 'border-blue-500 bg-blue-900/30'
                        : 'border-slate-600 bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-white font-medium text-sm">{spec.name}</div>
                    <div className="text-xs text-slate-400 mt-1">{spec.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Tool Selection */}
            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Select Tools ({selectedTools.length} selected, ~{formatNumber(selectedTools.length * 200)} tokens)
              </label>
              <div className="max-h-48 overflow-y-auto space-y-1 bg-slate-700 rounded p-2">
                {TOOL_LIBRARY.slice(0, 30).map((tool) => (
                  <label
                    key={tool.id}
                    className="flex items-center gap-2 p-2 hover:bg-slate-600 rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTools.includes(tool.id)}
                      onChange={() => handleToggleTool(tool.id)}
                      className="form-checkbox"
                    />
                    <span className="text-white text-sm">{tool.name}</span>
                    <Badge variant="outline" className="text-xs ml-auto">
                      ~{tool.tokens}t
                    </Badge>
                  </label>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button onClick={handleCreate} className="flex-1 bg-green-600 hover:bg-green-700">
                Create Agent
              </Button>
              <Button
                onClick={() => {
                  setIsCreating(false);
                  setAgentName('');
                  setSelectedTools([]);
                }}
                variant="outline"
                className="border-slate-600"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Execute Button */}
      {canExecute && (
        <Button
          onClick={executeMultiAgents}
          className="w-full bg-purple-600 hover:bg-purple-700 text-lg py-6"
        >
          <Brain className="w-5 h-5 mr-2" />
          Execute Multi-Agent System ({multiAgents.length} agents)
        </Button>
      )}

      {multiAgents.length === 0 && (
        <p className="text-center text-sm text-slate-400">
          Create at least one specialized agent to execute the multi-agent system
        </p>
      )}

      {multiAgents.length === 1 && (
        <p className="text-center text-sm text-blue-400">
          ✓ Ready to execute! With 1 agent, a Master Orchestrator will invoke your specialist
        </p>
      )}
    </div>
  );
}
