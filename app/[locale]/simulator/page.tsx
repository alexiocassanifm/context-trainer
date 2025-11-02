'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Plus,
  FileText,
  Wrench,
  AlertTriangle,
  Lightbulb,
  X,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  Zap,
} from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import { useSimulatorStore } from '@/store/simulator-store';
import { ContextVisualizer } from '@/components/context-visualizer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getLocalizedScenarioDataSync, getLocalizedToolLibrarySync } from '@/lib/localized-data';
import { createDocument, createSkill } from '@/lib/simulator-engine';
import { formatNumber, generateId } from '@/lib/utils';
import { QuerySimulator } from '@/components/query-simulator';
import { ErrorChainVisualizer } from '@/components/error-chain-visualizer';
import { ProgressiveDisclosureVisual } from '@/components/progressive-disclosure-visual';
import { MetricsCheckpoint } from '@/components/metrics-checkpoint';
import { AgentConfigPanel } from '@/components/agent-system/AgentConfigPanel';
import { ExecutionModal } from '@/components/agent-system/ExecutionModal';
import { QuerySimulationConfig, ErrorChainConfig, ProgressiveDisclosureConfig } from '@/lib/types';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

type ActivePanel = 'documents' | 'skills' | 'tools' | 'tactics' | 'agents' | null;

export default function SimulatorPage() {
  const t = useTranslations('common');
  const tButtons = useTranslations('common.buttons');
  const tPanels = useTranslations('simulator.panels');
  const tStatus = useTranslations('common.status');
  const tFeedback = useTranslations('simulator.feedback');
  const tHelp = useTranslations('helpModal');
  const tSimulator = useTranslations('simulator');
  const locale = useLocale();
  const router = useRouter();
  const [activePanel, setActivePanel] = useState<ActivePanel>('documents');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [progressExpanded, setProgressExpanded] = useState(false);
  const [showMetricsModal, setShowMetricsModal] = useState(false);

  // Carica dati localizzati
  const { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS } = useMemo(
    () => getLocalizedScenarioDataSync(locale),
    [locale]
  );

  const TOOL_LIBRARY = useMemo(
    () => getLocalizedToolLibrarySync(locale),
    [locale]
  );

  const {
    contextItems,
    agents,
    totalTokens,
    metrics,
    activeScenario,
    currentStep,
    addContextItem,
    removeContextItem,
    clearContext,
    reset,
    nextStep,
    previousStep,
    completeStep,
    loadScenario,
    addSimulatedQuery,
  } = useSimulatorStore();

  // Calculate counts for each category
  const documentCount = contextItems.filter((item) => item.type === 'document').length;
  const skillCount = contextItems.filter((item) => item.type === 'skill').length;
  const toolCount = contextItems.filter((item) => item.type === 'tool').length;
  const agentCount = agents.length;

  const handleAddDocument = (templateId: string) => {
    const template = DOCUMENT_TEMPLATES.find((t) => t.id === templateId);
    if (template) {
      // Check if this is a skill template (IDs starting with 'skill-')
      if (template.id.startsWith('skill-')) {
        // Map skill templates to their tier configuration
        const skillConfig: { [key: string]: { instructions: number; resources: number } } = {
          'skill-pdf': { instructions: 5000, resources: 50000 },
          'skill-excel': { instructions: 4800, resources: 40000 },
          'skill-report': { instructions: 4500, resources: 35000 },
        };

        const config = skillConfig[template.id];
        if (config) {
          const skill = createSkill(
            template.name,
            template.tokens, // metadataTokens (100)
            config.instructions,
            config.resources,
            template.description
          );
          addContextItem(skill);
          showToast(tFeedback('skillAdded', { name: template.name }), 'success');
          return;
        }
      }

      // Regular document
      const doc = createDocument(
        template.name,
        template.tokens,
        template.relevant,
        template.poisoned || false
      );
      addContextItem(doc);
    }
  };

  const handleAddTool = (toolId: string) => {
    const tool = TOOL_LIBRARY.find((t) => t.id === toolId);
    if (tool) {
      const toolItem = {
        id: tool.id,
        type: 'tool' as const,
        name: tool.name,
        tokens: tool.tokens,
        relevant: tool.relevant,
        description: tool.description,
      };
      addContextItem(toolItem);
    }
  };

  const handleAddAllTools = () => {
    let addedCount = 0;
    TOOL_LIBRARY.forEach((tool) => {
      if (!contextItems.some((item) => item.id === tool.id)) {
        const toolItem = {
          id: tool.id,
          type: 'tool' as const,
          name: tool.name,
          tokens: tool.tokens,
          relevant: tool.relevant,
          description: tool.description,
        };
        addContextItem(toolItem);
        addedCount++;
      }
    });
    showToast(tFeedback('toolsAdded', { count: addedCount }), 'success');
  };

  // Toast auto-hide
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setShowHelp(true);
      }
      if (e.key === 'Escape') {
        setShowHelp(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
  };

  // Tactic handlers
  const handleRAGFiltering = () => {
    // Remove all irrelevant documents and tools
    const irrelevantItems = contextItems.filter(item => item.relevant === false);
    const count = irrelevantItems.length;
    if (count > 0) {
      irrelevantItems.forEach(item => removeContextItem(item.id));
      showToast(tFeedback('itemsRemoved', { count }));
    }
  };

  const handleContextCompact = () => {
    // Compact all documents by reducing their token size by 70%
    // This simulates summarization/compression of content
    const documentsToCompact = contextItems.filter(item =>
      item.type === 'document' && !item.name.includes('(Compact)')
    );

    if (documentsToCompact.length > 0) {
      const tokensBefore = totalTokens;
      documentsToCompact.forEach(item => {
        removeContextItem(item.id);
        // Add compacted version
        const compacted = {
          ...item,
          id: `${item.id}-compact`,
          name: `${item.name} (Compact)`,
          tokens: Math.floor(item.tokens * 0.3), // Keep only 30% of original
        };
        addContextItem(compacted);
      });
      const tokensAfter = contextItems.reduce((sum, item) => {
        if (item.id.includes('-compact')) return sum + Math.floor(item.tokens * 0.3);
        if (!documentsToCompact.find(d => d.id === item.id)) return sum + item.tokens;
        return sum;
      }, 0);
      showToast(tFeedback('documentsCompacted', { count: documentsToCompact.length }));
    }
  };

  const handleToolPruning = () => {
    // Keep only the first 15 tools (optimal range)
    const toolItems = contextItems.filter(item => item.type === 'tool');
    const removed = toolItems.length - 15;
    if (toolItems.length > 15) {
      toolItems.slice(15).forEach(tool => removeContextItem(tool.id));
      showToast(tFeedback('toolsPruned', { removed }));
    }
  };

  const handleContextReset = () => {
    if (confirm('This will clear all context. Continue?')) {
      clearContext();
      showToast(tFeedback('contextReset'));
    }
  };

  // Helper function to get metrics badge color based on status
  const getMetricsBadgeColor = (
    actualMetrics: typeof metrics,
    expectedMetrics: { focusScore?: { min: number; max: number }; toolCount?: { min: number; max: number }; totalTokens?: { min: number; max: number } }
  ) => {
    const getStatus = (actual: number, expected?: { min: number; max: number }) => {
      if (!expected) return 'on-track';
      const { min, max } = expected;
      const tolerance = (max - min) * 0.2;
      if (actual >= min - tolerance && actual <= max + tolerance) return 'on-track';
      const significantDeviation = Math.abs(actual - ((min + max) / 2)) > (max - min);
      return significantDeviation ? 'major-issue' : 'slight-deviation';
    };

    const statuses = [];
    if (expectedMetrics.focusScore) statuses.push(getStatus(actualMetrics.focusScore, expectedMetrics.focusScore));
    if (expectedMetrics.toolCount) statuses.push(getStatus(actualMetrics.toolCount, expectedMetrics.toolCount));
    if (expectedMetrics.totalTokens) statuses.push(getStatus(actualMetrics.totalTokens, expectedMetrics.totalTokens));

    const overallStatus = statuses.every(s => s === 'on-track') ? 'on-track'
      : statuses.some(s => s === 'major-issue') ? 'major-issue'
      : 'slight-deviation';

    return overallStatus === 'on-track' ? 'bg-green-600 hover:bg-green-700'
      : overallStatus === 'slight-deviation' ? 'bg-yellow-600 hover:bg-yellow-700'
      : 'bg-red-600 hover:bg-red-700';
  };

  const currentScenarioStep = activeScenario?.steps[currentStep];
  const hasInteractiveComponent = currentScenarioStep?.interactive?.type != null;

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      {/* Top Bar */}
      <div className="bg-slate-800 border-b border-slate-700 px-6 py-3">
        <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/')}
              className="text-slate-300 hover:text-white"
            >
              <Home className="w-4 h-4 mr-2" />
              {t('navigation.home')}
            </Button>
            <LanguageSwitcher />
            {activeScenario && (
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-600">{activeScenario.title}</Badge>
                <span className="text-slate-400 text-sm">
                  Step {currentStep + 1} of {activeScenario.steps.length}
                </span>
                {currentScenarioStep?.expectedMetrics && (
                  <Badge
                    className={`cursor-pointer transition-all ${getMetricsBadgeColor(metrics, currentScenarioStep.expectedMetrics)}`}
                    onClick={() => setShowMetricsModal(true)}
                  >
                    📊 Check Metrics
                  </Badge>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right mr-4">
              <div className="text-2xl font-bold text-white">
                {formatNumber(totalTokens)}
              </div>
              <div className="text-xs text-slate-400">{t('tokens.label')}</div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={clearContext}
              className="text-amber-500 border-amber-500 hover:bg-amber-500 hover:text-white"
            >
              {t('navigation.clearContext')}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={reset}
              className="text-red-500 border-red-500 hover:bg-red-500 hover:text-white"
            >
              {t('navigation.resetAll')}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Context Visualizer */}
              <div className="lg:col-span-1">
                <ContextVisualizer />
              </div>

              {/* Main Panel with Tabs */}
              <div className="lg:col-span-2 space-y-4">
                {/* Horizontal Tab Navigation */}
                <div className="flex gap-2">
                  <Button
                    variant={activePanel === 'documents' ? 'default' : 'ghost'}
                    onClick={() => setActivePanel('documents')}
                    className="flex items-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    {tPanels('documentsCount', { count: documentCount })}
                  </Button>
                  <Button
                    variant={activePanel === 'skills' ? 'default' : 'ghost'}
                    onClick={() => setActivePanel('skills')}
                    className="flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4" />
                    {tPanels('skillsCount', { count: skillCount })}
                  </Button>
                  <Button
                    variant={activePanel === 'tools' ? 'default' : 'ghost'}
                    onClick={() => setActivePanel('tools')}
                    className="flex items-center gap-2"
                  >
                    <Wrench className="w-4 h-4" />
                    {tPanels('toolsCount', { count: toolCount })}
                  </Button>
                  <Button
                    variant={activePanel === 'tactics' ? 'default' : 'ghost'}
                    onClick={() => setActivePanel('tactics')}
                    className="flex items-center gap-2"
                  >
                    <Lightbulb className="w-4 h-4" />
                    {tPanels('tactics')}
                  </Button>
                  <Button
                    variant={activePanel === 'agents' ? 'default' : 'ghost'}
                    onClick={() => setActivePanel('agents')}
                    className="flex items-center gap-2"
                  >
                    <Wrench className="w-4 h-4" />
                    {tPanels('agentsCount', { count: agentCount })}
                  </Button>
                </div>
                <AnimatePresence mode="wait">
                  {activePanel === 'documents' && (
                    <motion.div
                      key="documents"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <Card className="bg-slate-800 border-slate-700">
                        <CardHeader>
                          <CardTitle className="text-white">{tPanels('addDocuments')}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid gap-3">
                            {DOCUMENT_TEMPLATES
                              .filter(template => {
                                // Exclude skill templates from Documents panel
                                if (template.id.startsWith('skill-')) return false;
                                // If scenario has filtering, only show those IDs
                                if (activeScenario?.availableDocumentIds) {
                                  return activeScenario.availableDocumentIds.includes(template.id);
                                }
                                return true;
                              })
                              .map((template) => {
                                const isAdded = contextItems.some(item =>
                                  item.type === 'document' && item.name === template.name
                                );
                                return (
                                  <div
                                    key={template.id}
                                    className="flex items-center justify-between p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                                  >
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium text-white">
                                          {template.name}
                                        </span>
                                        <Badge
                                          variant={template.relevant ? 'default' : 'secondary'}
                                          className="text-xs"
                                        >
                                          {template.relevant ? tStatus('relevant') : tStatus('irrelevant')}
                                        </Badge>
                                        {template.poisoned && (
                                          <Badge variant="destructive" className="text-xs">
                                            <AlertTriangle className="w-3 h-3 mr-1" />
                                            {tStatus('poisoned')}
                                          </Badge>
                                        )}
                                        {isAdded && (
                                          <Badge variant="outline" className="text-xs text-green-400 border-green-400">
                                            <CheckCircle className="w-3 h-3 mr-1" />
                                            {tStatus('added')}
                                          </Badge>
                                        )}
                                      </div>
                                      <p className="text-sm text-slate-300">
                                        {template.description}
                                      </p>
                                      <p className="text-xs text-slate-400 mt-1">
                                        {formatNumber(template.tokens)} tokens
                                      </p>
                                    </div>
                                    <Button
                                      onClick={() => handleAddDocument(template.id)}
                                      size="sm"
                                      className="ml-4"
                                      disabled={isAdded}
                                    >
                                      {isAdded ? <CheckCircle className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                    </Button>
                                  </div>
                                );
                              })}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}

                  {activePanel === 'skills' && (
                    <motion.div
                      key="skills"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <Card className="bg-slate-800 border-slate-700">
                        <CardHeader>
                          <CardTitle className="text-white flex items-center gap-2">
                            <Zap className="w-5 h-5 text-cyan-400" />
                            {tPanels('addSkills')}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-slate-300 text-sm">
                            Skills use progressive disclosure to load in 3 tiers: metadata (~100 tokens),
                            instructions (~5k tokens when triggered), and resources (accessed but not loaded).
                          </p>
                          <div className="grid gap-3">
                            {DOCUMENT_TEMPLATES
                              .filter(template => {
                                // Only show skill templates in Skills panel
                                if (!template.id.startsWith('skill-')) return false;
                                // If scenario has filtering, only show those IDs
                                if (activeScenario?.availableDocumentIds) {
                                  return activeScenario.availableDocumentIds.includes(template.id);
                                }
                                return true;
                              })
                              .map((template) => {
                                const isAdded = contextItems.some(item =>
                                  item.type === 'skill' && item.name === template.name
                                );
                                return (
                                  <div
                                    key={template.id}
                                    className="flex items-center justify-between p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors border-l-4 border-cyan-500"
                                  >
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium text-white">
                                          {template.name}
                                        </span>
                                        <Badge variant="outline" className="text-xs text-cyan-400 border-cyan-400">
                                          Skill
                                        </Badge>
                                        {isAdded && (
                                          <Badge variant="outline" className="text-xs text-green-400 border-green-400">
                                            <CheckCircle className="w-3 h-3 mr-1" />
                                            {tStatus('added')}
                                          </Badge>
                                        )}
                                      </div>
                                      <p className="text-sm text-slate-300">
                                        {template.description}
                                      </p>
                                      <p className="text-xs text-slate-400 mt-1">
                                        {formatNumber(template.tokens)} tokens (Tier 1)
                                      </p>
                                    </div>
                                    <Button
                                      onClick={() => handleAddDocument(template.id)}
                                      size="sm"
                                      className="ml-4 bg-cyan-600 hover:bg-cyan-700"
                                      disabled={isAdded}
                                    >
                                      {isAdded ? <CheckCircle className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                    </Button>
                                  </div>
                                );
                              })}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}

                  {activePanel === 'tools' && (
                    <motion.div
                      key="tools"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <Card className="bg-slate-800 border-slate-700">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-white">{tPanels('addTools')}</CardTitle>
                            <Button
                              onClick={handleAddAllTools}
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700"
                              disabled={TOOL_LIBRARY.every((tool) => contextItems.some((item) => item.id === tool.id))}
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              {tButtons('addAll')} {tPanels('tools')} ({TOOL_LIBRARY.length})
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid gap-3 max-h-[600px] overflow-y-auto">
                            {TOOL_LIBRARY
                              .filter(tool => {
                                // If scenario has filtering, only show those IDs
                                if (activeScenario?.availableToolIds) {
                                  return activeScenario.availableToolIds.includes(tool.id);
                                }
                                return true;
                              })
                              .map((tool) => {
                                const isAdded = contextItems.some((item) => item.id === tool.id);
                                return (
                                  <div
                                    key={tool.id}
                                    className="flex items-center justify-between p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                                  >
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium text-white">
                                          {tool.name}
                                        </span>
                                        <Badge variant="outline" className="text-xs">
                                          {tool.category}
                                        </Badge>
                                        {isAdded && (
                                          <Badge variant="outline" className="text-xs text-green-400 border-green-400">
                                            <CheckCircle className="w-3 h-3 mr-1" />
                                            {tStatus('added')}
                                          </Badge>
                                        )}
                                      </div>
                                      <p className="text-sm text-slate-300">{tool.description}</p>
                                      <p className="text-xs text-slate-400 mt-1">
                                        ~{tool.tokens} tokens
                                      </p>
                                    </div>
                                    <Button
                                      onClick={() => handleAddTool(tool.id)}
                                      size="sm"
                                      className="ml-4"
                                      disabled={isAdded}
                                    >
                                      {isAdded ? <CheckCircle className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                    </Button>
                                  </div>
                                );
                              })}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}

                  {activePanel === 'agents' && (
                    <motion.div
                      key="agents"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <Card className="bg-slate-800 border-slate-700">
                        <CardHeader>
                          <CardTitle className="text-white">Multi-Agent System</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <AgentConfigPanel />
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}

                  {activePanel === 'tactics' && (
                    <motion.div
                      key="tactics"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <Card className="bg-slate-800 border-slate-700">
                        <CardHeader>
                          <CardTitle className="text-white">Optimization Tactics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-slate-300 text-sm mb-4">
                            Apply these tactics to optimize context and improve performance:
                          </p>

                          <div className="space-y-3">
                            {/* RAG Filtering */}
                            <div className="p-4 bg-slate-700 rounded-lg">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="text-white font-medium">RAG Filtering</h4>
                                  <p className="text-slate-400 text-xs mt-1">
                                    Remove irrelevant documents and tools
                                  </p>
                                </div>
                                <Button
                                  onClick={handleRAGFiltering}
                                  size="sm"
                                  className="bg-blue-600 hover:bg-blue-700"
                                  disabled={!contextItems.some(item => item.relevant === false)}
                                >
                                  Apply
                                </Button>
                              </div>
                              <p className="text-xs text-slate-500">
                                Impact: Removes {contextItems.filter(item => item.relevant === false).length} irrelevant items
                              </p>
                            </div>

                            {/* Tool Pruning */}
                            <div className="p-4 bg-slate-700 rounded-lg">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="text-white font-medium">Prune Tools</h4>
                                  <p className="text-slate-400 text-xs mt-1">
                                    Keep only 15 most relevant tools
                                  </p>
                                </div>
                                <Button
                                  onClick={handleToolPruning}
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700"
                                  disabled={contextItems.filter(item => item.type === 'tool').length <= 15}
                                >
                                  Apply
                                </Button>
                              </div>
                              <p className="text-xs text-slate-500">
                                Current: {contextItems.filter(item => item.type === 'tool').length} tools (optimal: 5-15)
                              </p>
                            </div>

                            {/* Context Compact */}
                            <div className="p-4 bg-slate-700 rounded-lg">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="text-white font-medium">Context Compact</h4>
                                  <p className="text-slate-400 text-xs mt-1">
                                    Compress all documents by 70%
                                  </p>
                                </div>
                                <Button
                                  onClick={handleContextCompact}
                                  size="sm"
                                  className="bg-purple-600 hover:bg-purple-700"
                                  disabled={!contextItems.some(item => item.type === 'document' && !item.name.includes('(Compact)'))}
                                >
                                  Apply
                                </Button>
                              </div>
                              <p className="text-xs text-slate-500">
                                Documents: {contextItems.filter(item => item.type === 'document' && !item.name.includes('(Compact)')).length} can be compacted
                              </p>
                            </div>

                            {/* Context Reset */}
                            <div className="p-4 bg-slate-700 rounded-lg">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="text-white font-medium">Reset Context</h4>
                                  <p className="text-slate-400 text-xs mt-1">
                                    Clear everything and start fresh
                                  </p>
                                </div>
                                <Button
                                  onClick={handleContextReset}
                                  size="sm"
                                  variant="destructive"
                                  disabled={contextItems.length === 0}
                                >
                                  Reset
                                </Button>
                              </div>
                              <p className="text-xs text-slate-500">
                                Will remove all {contextItems.length} items
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Current Context Items */}
            {contextItems.length > 0 && (
              <Card className="mt-6 bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">{tSimulator('currentContextItems')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {contextItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-slate-700 rounded-lg"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              item.type === 'document'
                                ? 'bg-green-500'
                                : item.type === 'tool'
                                ? 'bg-yellow-500'
                                : 'bg-blue-500'
                            }`}
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-white font-medium">{item.name}</span>
                              {item.relevant === false && (
                                <Badge variant="secondary" className="text-xs">
                                  Irrelevant
                                </Badge>
                              )}
                              {item.poisoned && (
                                <Badge variant="destructive" className="text-xs">
                                  <AlertTriangle className="w-3 h-3 mr-1" />
                                  Poisoned
                                </Badge>
                              )}
                            </div>
                            <span className="text-sm text-slate-400">
                              {formatNumber(item.tokens)} tokens
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeContextItem(item.id)}
                          className="text-slate-400 hover:text-red-500"
                          disabled={activeScenario?.id === 'poisoned-goal'}
                          title={
                            activeScenario?.id === 'poisoned-goal'
                              ? '⚠️ In a real conversation, you cannot remove documents already in context'
                              : 'Remove item from context'
                          }
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Scenario Guide Panel (Right) - Dynamic Width */}
        {activeScenario && currentScenarioStep && (
          <motion.div
            className="bg-slate-800 border-l border-slate-700 p-6 overflow-y-auto"
            initial={false}
            animate={{
              width: hasInteractiveComponent ? '42rem' : '24rem',
            }}
            transition={{
              duration: 0.3,
              ease: 'easeInOut',
            }}
          >
            {/* Step Title */}
            <h3 className="text-xl font-bold text-white mb-4">
              Current Step: {currentScenarioStep.title}
            </h3>

            {/* Instruction Card */}
            <Card className="bg-blue-900 border-blue-700 mb-6">
              <CardContent className="p-4">
                <p className="text-blue-100">{currentScenarioStep.instruction}</p>
              </CardContent>
            </Card>

            {/* Metrics Checkpoint removed - now accessible via badge in top bar */}

            {/* Interactive Components - Now with Full Width */}
            {currentScenarioStep.interactive?.type === 'query-simulation' && (
              <div className="mb-6">
                <QuerySimulator
                  config={currentScenarioStep.interactive.config as QuerySimulationConfig}
                  contextItems={contextItems}
                  onQueryExecuted={(query) => {
                    addSimulatedQuery(query);
                    showToast(tFeedback('queryExecuted'), 'info');
                  }}
                />
              </div>
            )}

            {currentScenarioStep.interactive?.type === 'error-chain-visual' && (
              <div className="mb-6">
                <ErrorChainVisualizer
                  config={currentScenarioStep.interactive.config as ErrorChainConfig}
                  contextItems={contextItems}
                  animated={true}
                />
              </div>
            )}

            {currentScenarioStep.interactive?.type === 'progressive-disclosure-visual' && (
              <div className="mb-6">
                <ProgressiveDisclosureVisual
                  config={currentScenarioStep.interactive.config as ProgressiveDisclosureConfig}
                />
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-2 mb-6">
              <Button
                onClick={() => {
                  completeStep(currentScenarioStep.id);
                  showToast(tFeedback('stepCompleted', { step: currentStep + 1 }), 'success');
                  if (currentStep < activeScenario.steps.length - 1) {
                    setTimeout(() => nextStep(), 500);
                  } else {
                    showToast(tFeedback('scenarioCompleted'), 'success');
                  }
                }}
                className="flex-1 bg-green-600 hover:bg-green-700"
                size="lg"
              >
                {currentStep < activeScenario.steps.length - 1 ? tButtons('completeAndNext') : tButtons('complete')}
              </Button>
              {currentStep > 0 && (
                <Button
                  onClick={previousStep}
                  variant="outline"
                  size="lg"
                  className="border-blue-400 text-blue-400 hover:bg-blue-900"
                >
                  {tButtons('back')}
                </Button>
              )}
            </div>

            {/* Collapsible Progress */}
            <button
              onClick={() => setProgressExpanded(!progressExpanded)}
              className="flex items-center justify-between w-full p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors mb-2"
            >
              <span className="text-sm font-medium text-slate-300">
                Progress: Step {currentStep + 1} of {activeScenario.steps.length}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-slate-400 transition-transform ${
                  progressExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {progressExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-1.5 pt-2">
                    {activeScenario.steps.map((step, idx) => (
                      <div
                        key={step.id}
                        className={`flex items-center gap-2 p-2 rounded text-sm ${
                          idx === currentStep ? 'bg-slate-600' : ''
                        }`}
                      >
                        <Badge
                          variant={step.completed ? 'default' : 'outline'}
                          className="text-xs"
                        >
                          {idx + 1}
                        </Badge>
                        <span
                          className={`text-slate-300 truncate text-sm ${
                            step.completed ? 'line-through text-slate-500' : ''
                          }`}
                        >
                          {step.title}
                        </span>
                        {step.completed && (
                          <CheckCircle className="h-3 w-3 text-green-500 ml-auto" />
                        )}
                        {idx === currentStep && !step.completed && (
                          <Badge variant="secondary" className="ml-auto text-xs">
                            Current
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Bottom Status Bar */}
      <div className="bg-slate-800 border-t border-slate-700 px-6 py-2">
        <div className="flex items-center justify-between max-w-screen-2xl mx-auto text-sm text-slate-400">
          <span>Context Trainer v1.0 - Educational Simulator</span>
          <button
            onClick={() => setShowHelp(true)}
            className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            Press ? for help
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <div className={`flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg ${
              toast.type === 'success' ? 'bg-green-600' : 'bg-blue-600'
            }`}>
              <CheckCircle className="w-5 h-5 text-white" />
              <span className="text-white font-medium">{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Execution Modal */}
      <ExecutionModal />

      {/* Metrics Modal */}
      <AnimatePresence>
        {showMetricsModal && currentScenarioStep?.expectedMetrics && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6"
            onClick={() => setShowMetricsModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 rounded-lg shadow-2xl max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between rounded-t-lg">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span className="text-2xl">📊</span>
                  Metrics Checkpoint
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowMetricsModal(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="p-6">
                <MetricsCheckpoint
                  expectedMetrics={currentScenarioStep.expectedMetrics}
                  actualMetrics={metrics}
                  onBackClick={() => {
                    setShowMetricsModal(false);
                    if (currentStep > 0) previousStep();
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Help Modal */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6"
            onClick={() => setShowHelp(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-800 rounded-lg shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <HelpCircle className="w-6 h-6" />
                  {tHelp('title')}
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowHelp(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="p-6 space-y-6">
                {/* Current Scenario Info */}
                {activeScenario && (
                  <Card className="bg-blue-900 border-blue-700">
                    <CardHeader>
                      <CardTitle className="text-white">{tHelp('currentScenario.title', { title: activeScenario.title })}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-blue-100">{activeScenario.description}</p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-blue-300">{tHelp('currentScenario.difficulty')}</span>
                          <Badge className="ml-2 capitalize">{activeScenario.difficulty}</Badge>
                        </div>
                        <div>
                          <span className="text-blue-300">{tHelp('currentScenario.estimatedTime')}</span>
                          <span className="text-white ml-2">{activeScenario.estimatedTime} {tHelp('currentScenario.minutes')}</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-blue-200 font-semibold mb-2">{tHelp('currentScenario.learningObjectives')}</h4>
                        <ul className="list-disc list-inside space-y-1 text-blue-100">
                          {activeScenario.learningObjectives.map((obj, i) => (
                            <li key={i}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Interface Guide */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{tHelp('interfaceGuide.title')}</h3>
                  <div className="space-y-3 text-slate-300">
                    <div className="flex gap-3">
                      <FileText className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white">{tHelp('interfaceGuide.documentsPanel.title')}</strong> {tHelp('interfaceGuide.documentsPanel.description')}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Wrench className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white">{tHelp('interfaceGuide.toolsPanel.title')}</strong> {tHelp('interfaceGuide.toolsPanel.description')}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Lightbulb className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white">{tHelp('interfaceGuide.tacticsPanel.title')}</strong> {tHelp('interfaceGuide.tacticsPanel.description')}
                      </div>
                    </div>
                  </div>
                </div>

                {/* How to Use */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{tHelp('howToUse.title')}</h3>
                  <ol className="list-decimal list-inside space-y-2 text-slate-300">
                    <li><strong className="text-white">{tHelp('howToUse.step1.label')}</strong> {tHelp('howToUse.step1.description')}</li>
                    <li><strong className="text-white">{tHelp('howToUse.step2.label')}</strong> {tHelp('howToUse.step2.description')}</li>
                    <li><strong className="text-white">{tHelp('howToUse.step3.label')}</strong> {tHelp('howToUse.step3.description')}</li>
                    <li><strong className="text-white">{tHelp('howToUse.step4.label')}</strong> {tHelp('howToUse.step4.description')}</li>
                    <li><strong className="text-white">{tHelp('howToUse.step5.label')}</strong> {tHelp('howToUse.step5.description')}</li>
                    <li><strong className="text-white">{tHelp('howToUse.step6.label')}</strong> {tHelp('howToUse.step6.description')}</li>
                  </ol>
                </div>

                {/* Key Concepts */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{tHelp('keyConcepts.title')}</h3>
                  <div className="grid gap-3">
                    <div className="p-3 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-1">{tHelp('keyConcepts.tokens.title')}</h4>
                      <p className="text-slate-300 text-sm">{tHelp('keyConcepts.tokens.description')}</p>
                    </div>
                    <div className="p-3 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-1">{tHelp('keyConcepts.focusScore.title')}</h4>
                      <p className="text-slate-300 text-sm">{tHelp('keyConcepts.focusScore.description')}</p>
                    </div>
                    <div className="p-3 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-1">{tHelp('keyConcepts.relevanceRatio.title')}</h4>
                      <p className="text-slate-300 text-sm">{tHelp('keyConcepts.relevanceRatio.description')}</p>
                    </div>
                    <div className="p-3 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-1">{tHelp('keyConcepts.degradationThreshold.title')}</h4>
                      <p className="text-slate-300 text-sm">{tHelp('keyConcepts.degradationThreshold.description')}</p>
                    </div>
                  </div>
                </div>

                {/* Keyboard Shortcuts */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{tHelp('keyboardShortcuts.title')}</h3>
                  <div className="space-y-2 text-slate-300">
                    <div className="flex items-center justify-between p-2 bg-slate-700 rounded">
                      <span>{tHelp('keyboardShortcuts.showHelp')}</span>
                      <Badge variant="outline" className="font-mono">?</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-700 rounded">
                      <span>{tHelp('keyboardShortcuts.closeModal')}</span>
                      <Badge variant="outline" className="font-mono">ESC</Badge>
                    </div>
                  </div>
                </div>

                {/* Tips */}
                <div className="bg-green-900 border border-green-700 rounded-lg p-4">
                  <h4 className="text-green-100 font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    {tHelp('proTips.title')}
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-green-100 text-sm">
                    <li>{tHelp('proTips.tip1')}</li>
                    <li>{tHelp('proTips.tip2')}</li>
                    <li>{tHelp('proTips.tip3')}</li>
                    <li>{tHelp('proTips.tip4')}</li>
                    <li>{tHelp('proTips.tip5')}</li>
                  </ul>
                </div>
              </div>

              <div className="sticky bottom-0 bg-slate-800 border-t border-slate-700 px-6 py-4">
                <Button
                  onClick={() => setShowHelp(false)}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {tHelp('closeButton')}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
