'use client';

import React, { useState, useEffect } from 'react';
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
  Settings,
  CheckCircle,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import { useSimulatorStore } from '@/store/simulator-store';
import { ContextVisualizer } from '@/components/context-visualizer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS } from '@/lib/scenario-data';
import { TOOL_LIBRARY } from '@/lib/tool-library';
import { createDocument } from '@/lib/simulator-engine';
import { formatNumber, generateId } from '@/lib/utils';
import { QuerySimulator } from '@/components/query-simulator';
import { ErrorChainVisualizer } from '@/components/error-chain-visualizer';
import { QuerySimulationConfig, ErrorChainConfig } from '@/lib/types';

type ActivePanel = 'documents' | 'tools' | 'tactics' | 'scenarios' | null;

export default function SimulatorPage() {
  const router = useRouter();
  const [activePanel, setActivePanel] = useState<ActivePanel>('documents');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [progressExpanded, setProgressExpanded] = useState(false);

  const {
    contextItems,
    totalTokens,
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

  const handleAddDocument = (templateId: string) => {
    const template = DOCUMENT_TEMPLATES.find((t) => t.id === templateId);
    if (template) {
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
      showToast(`Removed ${count} irrelevant items via RAG filtering`);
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
      showToast(`Context compacted - reduced ${documentsToCompact.length} documents by 70%`);
    }
  };

  const handleToolPruning = () => {
    // Keep only the first 15 tools (optimal range)
    const toolItems = contextItems.filter(item => item.type === 'tool');
    const removed = toolItems.length - 15;
    if (toolItems.length > 15) {
      toolItems.slice(15).forEach(tool => removeContextItem(tool.id));
      showToast(`Pruned ${removed} tools - keeping optimal 15`);
    }
  };

  const handleContextReset = () => {
    if (confirm('This will clear all context. Continue?')) {
      clearContext();
      showToast('Context reset - starting fresh');
    }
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
              Home
            </Button>
            {activeScenario && (
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-600">{activeScenario.title}</Badge>
                <span className="text-slate-400 text-sm">
                  Step {currentStep + 1} of {activeScenario.steps.length}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right mr-4">
              <div className="text-2xl font-bold text-white">
                {formatNumber(totalTokens)}
              </div>
              <div className="text-xs text-slate-400">tokens</div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={clearContext}
              className="text-amber-500 border-amber-500 hover:bg-amber-500 hover:text-white"
            >
              Clear Context
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={reset}
              className="text-red-500 border-red-500 hover:bg-red-500 hover:text-white"
            >
              Reset All
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Control Panel (Collapses when interactive) */}
        <motion.div
          className="bg-slate-800 border-r border-slate-700 overflow-y-auto"
          initial={false}
          animate={{
            width: hasInteractiveComponent ? '4rem' : '16rem',
          }}
          transition={{
            duration: 0.3,
            ease: 'easeInOut',
          }}
        >
          <div className="p-4 space-y-2">
            <Button
              variant={activePanel === 'documents' ? 'default' : 'ghost'}
              className={`w-full ${hasInteractiveComponent ? 'justify-center px-0' : 'justify-start'}`}
              onClick={() => setActivePanel('documents')}
              title="Documents"
            >
              <FileText className="w-4 h-4" />
              {!hasInteractiveComponent && <span className="ml-2">Documents</span>}
            </Button>
            <Button
              variant={activePanel === 'tools' ? 'default' : 'ghost'}
              className={`w-full ${hasInteractiveComponent ? 'justify-center px-0' : 'justify-start'}`}
              onClick={() => setActivePanel('tools')}
              title="Tools"
            >
              <Wrench className="w-4 h-4" />
              {!hasInteractiveComponent && <span className="ml-2">Tools</span>}
            </Button>
            <Button
              variant={activePanel === 'tactics' ? 'default' : 'ghost'}
              className={`w-full ${hasInteractiveComponent ? 'justify-center px-0' : 'justify-start'}`}
              onClick={() => setActivePanel('tactics')}
              title="Tactics"
            >
              <Lightbulb className="w-4 h-4" />
              {!hasInteractiveComponent && <span className="ml-2">Tactics</span>}
            </Button>
            <Button
              variant={activePanel === 'scenarios' ? 'default' : 'ghost'}
              className={`w-full ${hasInteractiveComponent ? 'justify-center px-0' : 'justify-start'}`}
              onClick={() => setActivePanel('scenarios')}
              title="Scenarios"
            >
              <Settings className="w-4 h-4" />
              {!hasInteractiveComponent && <span className="ml-2">Scenarios</span>}
            </Button>
          </div>
        </motion.div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Context Visualizer */}
              <div className="lg:col-span-1">
                <ContextVisualizer />
              </div>

              {/* Main Panel */}
              <div className="lg:col-span-2">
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
                          <CardTitle className="text-white">Add Documents</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid gap-3">
                            {DOCUMENT_TEMPLATES.map((template) => (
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
                                      {template.relevant ? 'Relevant' : 'Irrelevant'}
                                    </Badge>
                                    {template.poisoned && (
                                      <Badge variant="destructive" className="text-xs">
                                        <AlertTriangle className="w-3 h-3 mr-1" />
                                        Contains Errors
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
                                >
                                  <Plus className="w-4 h-4" />
                                </Button>
                              </div>
                            ))}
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
                          <CardTitle className="text-white">Add Tools</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid gap-3 max-h-[600px] overflow-y-auto">
                            {TOOL_LIBRARY.slice(0, 20).map((tool) => (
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
                                  disabled={contextItems.some((item) => item.id === tool.id)}
                                >
                                  <Plus className="w-4 h-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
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

                  {activePanel === 'scenarios' && (
                    <motion.div
                      key="scenarios"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <Card className="bg-slate-800 border-slate-700">
                        <CardHeader>
                          <CardTitle className="text-white">Available Scenarios</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-slate-300 text-sm mb-4">
                            Select a training scenario to learn different context management concepts:
                          </p>

                          <div className="space-y-3">
                            {TRAINING_SCENARIOS.map((scenario) => (
                              <div
                                key={scenario.id}
                                className={`p-4 rounded-lg border-2 transition-all ${
                                  activeScenario?.id === scenario.id
                                    ? 'bg-blue-900 border-blue-500'
                                    : 'bg-slate-700 border-slate-600 hover:border-slate-500'
                                }`}
                              >
                                <div className="flex items-start justify-between mb-2">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                      <h4 className="text-white font-semibold">{scenario.title}</h4>
                                      {activeScenario?.id === scenario.id && (
                                        <Badge className="bg-blue-600">Active</Badge>
                                      )}
                                    </div>
                                    <p className="text-slate-300 text-sm mb-2">
                                      {scenario.description}
                                    </p>
                                    <div className="flex gap-3 text-xs text-slate-400">
                                      <span className="capitalize">{scenario.difficulty}</span>
                                      <span>•</span>
                                      <span>{scenario.estimatedTime} min</span>
                                      <span>•</span>
                                      <span>{scenario.steps.length} steps</span>
                                    </div>
                                  </div>
                                  {activeScenario?.id !== scenario.id && (
                                    <Button
                                      onClick={() => {
                                        if (confirm('Switch scenario? This will reset your progress.')) {
                                          loadScenario(scenario);
                                          showToast(`Loaded: ${scenario.title}`, 'info');
                                        }
                                      }}
                                      size="sm"
                                      className="ml-4 bg-blue-600 hover:bg-blue-700"
                                    >
                                      Load
                                    </Button>
                                  )}
                                </div>
                              </div>
                            ))}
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
                  <CardTitle className="text-white">Current Context Items</CardTitle>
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

            {/* Interactive Components - Now with Full Width */}
            {currentScenarioStep.interactive?.type === 'query-simulation' && (
              <div className="mb-6">
                <QuerySimulator
                  config={currentScenarioStep.interactive.config as QuerySimulationConfig}
                  contextItems={contextItems}
                  onQueryExecuted={(query) => {
                    addSimulatedQuery(query);
                    showToast('Query executed', 'info');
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

            {/* Navigation Buttons */}
            <div className="flex gap-2 mb-6">
              <Button
                onClick={() => {
                  completeStep(currentScenarioStep.id);
                  showToast(`✓ Step ${currentStep + 1} completed!`, 'success');
                  if (currentStep < activeScenario.steps.length - 1) {
                    setTimeout(() => nextStep(), 500);
                  } else {
                    showToast('🎉 Scenario completed!', 'success');
                  }
                }}
                className="flex-1 bg-green-600 hover:bg-green-700"
                size="lg"
              >
                {currentStep < activeScenario.steps.length - 1 ? 'Complete & Next' : 'Complete'}
              </Button>
              {currentStep > 0 && (
                <Button
                  onClick={previousStep}
                  variant="outline"
                  size="lg"
                  className="border-blue-400 text-blue-400 hover:bg-blue-900"
                >
                  Back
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
                  Help & Guide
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
                      <CardTitle className="text-white">Current Scenario: {activeScenario.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-blue-100">{activeScenario.description}</p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-blue-300">Difficulty:</span>
                          <Badge className="ml-2 capitalize">{activeScenario.difficulty}</Badge>
                        </div>
                        <div>
                          <span className="text-blue-300">Estimated Time:</span>
                          <span className="text-white ml-2">{activeScenario.estimatedTime} minutes</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-blue-200 font-semibold mb-2">Learning Objectives:</h4>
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
                  <h3 className="text-xl font-bold text-white mb-3">Interface Guide</h3>
                  <div className="space-y-3 text-slate-300">
                    <div className="flex gap-3">
                      <FileText className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white">Documents Panel:</strong> Add documents to context.
                        Each document has a token size. Watch the counter grow!
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Wrench className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white">Tools Panel:</strong> Add tools to your agent.
                        Too many tools can cause confusion!
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Lightbulb className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white">Tactics Panel:</strong> Apply optimization tactics
                        like RAG filtering, context compact, and tool pruning to improve performance.
                      </div>
                    </div>
                  </div>
                </div>

                {/* How to Use */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">How to Use This Simulator</h3>
                  <ol className="list-decimal list-inside space-y-2 text-slate-300">
                    <li><strong className="text-white">Follow the steps</strong> shown in the right panel</li>
                    <li><strong className="text-white">Add items</strong> using the + buttons in each panel</li>
                    <li><strong className="text-white">Watch metrics</strong> update in real-time (token count, focus score)</li>
                    <li><strong className="text-white">Apply tactics</strong> when performance degrades</li>
                    <li><strong className="text-white">Complete steps</strong> by clicking "Complete & Next"</li>
                    <li><strong className="text-white">Learn from warnings</strong> that appear as context grows</li>
                  </ol>
                </div>

                {/* Key Concepts */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Key Concepts</h3>
                  <div className="grid gap-3">
                    <div className="p-3 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-1">Tokens</h4>
                      <p className="text-slate-300 text-sm">Units of text that consume AI "working memory".
                      More tokens = more processing load.</p>
                    </div>
                    <div className="p-3 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-1">Focus Score</h4>
                      <p className="text-slate-300 text-sm">Measure of how well the AI can focus.
                      Drops when context is too large or cluttered.</p>
                    </div>
                    <div className="p-3 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-1">Relevance Ratio</h4>
                      <p className="text-slate-300 text-sm">Percentage of relevant content in context.
                      Higher is better!</p>
                    </div>
                    <div className="p-3 bg-slate-700 rounded-lg">
                      <h4 className="text-white font-semibold mb-1">Degradation Threshold</h4>
                      <p className="text-slate-300 text-sm">Context quality starts dropping after 32k tokens.
                      Critical warning at 180k+.</p>
                    </div>
                  </div>
                </div>

                {/* Keyboard Shortcuts */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Keyboard Shortcuts</h3>
                  <div className="space-y-2 text-slate-300">
                    <div className="flex items-center justify-between p-2 bg-slate-700 rounded">
                      <span>Show help</span>
                      <Badge variant="outline" className="font-mono">?</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-slate-700 rounded">
                      <span>Close modal</span>
                      <Badge variant="outline" className="font-mono">ESC</Badge>
                    </div>
                  </div>
                </div>

                {/* Tips */}
                <div className="bg-green-900 border border-green-700 rounded-lg p-4">
                  <h4 className="text-green-100 font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    Pro Tips
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-green-100 text-sm">
                    <li>Start small - add a few items and watch what happens</li>
                    <li>Pay attention to warnings - they teach important concepts</li>
                    <li>Experiment with tactics - see the before/after impact</li>
                    <li>Don't rush - take time to understand each step</li>
                    <li>It's a sandbox - you can't break anything!</li>
                  </ul>
                </div>
              </div>

              <div className="sticky bottom-0 bg-slate-800 border-t border-slate-700 px-6 py-4">
                <Button
                  onClick={() => setShowHelp(false)}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Got it! Let's continue
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
