'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSimulatorStore } from '@/store/simulator-store';
import { X, Brain, TrendingUp, TrendingDown, Play, Pause, SkipForward, SkipBack, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatNumber } from '@/lib/utils';

export function ExecutionModal() {
  const {
    currentExecution,
    clearExecution,
    multiAgents,
    executionProgress,
    playExecution,
    pauseExecution,
    stepForward,
    setSpeed,
  } = useSimulatorStore();

  if (!currentExecution) return null;

  const { agentExecutions, orchestrator, singleAgentApproach, multiAgentApproach, improvement } =
    currentExecution;

  // Calculate which agents have completed up to currentStepIndex
  const completedAgents = new Set<string>();
  const { visibleSteps } = executionProgress;

  // For each agent execution, check if its last step is visible
  agentExecutions.forEach((agentExec) => {
    const agentSteps = visibleSteps.filter(step => step.agentId === agentExec.agentId && step.stepType === 'agent-action');
    const agentTotalSteps = agentExec.timeline.length;

    // If all agent steps are visible, it's completed
    if (agentSteps.length === agentTotalSteps) {
      completedAgents.add(agentExec.agentId);
    }
  });

  // Filter orchestrator agent outputs to show only completed agents
  const visibleAgentOutputs = orchestrator.agentOutputs.filter(output =>
    completedAgents.has(output.agentId)
  );

  // Calculate progressive total input tokens
  const progressiveTotalInputTokens = visibleAgentOutputs.reduce(
    (sum, output) => sum + output.tokens,
    0
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6 overflow-y-auto"
        onClick={clearExecution}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-slate-900 rounded-lg shadow-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-slate-800 border-b border-slate-700 px-4 py-2.5 flex items-center justify-between sticky top-0 z-10">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" />
              Multi-Agent Execution Results
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={clearExecution}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Control Bar */}
          <div className="bg-slate-800 border-b border-slate-700 px-4 py-2 flex items-center gap-2 sticky top-[52px] z-10">
            {/* Play/Pause Button */}
            <Button
              onClick={executionProgress.phase === 'playing' ? pauseExecution : playExecution}
              disabled={executionProgress.phase === 'completed'}
              className={
                executionProgress.phase === 'playing'
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-green-600 hover:bg-green-700'
              }
            >
              {executionProgress.phase === 'playing' ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Play
                </>
              )}
            </Button>

            {/* Step Forward */}
            <Button
              onClick={stepForward}
              disabled={executionProgress.phase === 'playing' || executionProgress.phase === 'completed'}
              variant="outline"
              className="border-blue-500 text-blue-400 hover:bg-blue-900"
            >
              <SkipForward className="w-4 h-4 mr-2" />
              Step
            </Button>

            {/* Progress Bar */}
            <div className="flex-1 mx-4">
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(executionProgress.currentStepIndex / Math.max(executionProgress.totalSteps, 1)) * 100}%`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Step Counter */}
            <div className="flex items-center gap-2">
              <span className="text-slate-300 text-sm font-mono">
                Step {executionProgress.currentStepIndex} / {executionProgress.totalSteps}
              </span>

              {executionProgress.phase === 'completed' && (
                <Badge className="bg-green-600 ml-2">Completed!</Badge>
              )}
            </div>

            {/* Speed Control */}
            <select
              value={executionProgress.animationSpeed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="px-3 py-1.5 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="1000">0.5x</option>
              <option value="500">1x</option>
              <option value="250">2x</option>
              <option value="100">4x</option>
            </select>
          </div>

          <div className="p-4 grid md:grid-cols-2 gap-4 h-[calc(90vh-120px)]">
            {/* Left Column: Execution Timeline */}
            <div className="overflow-y-auto pr-2 h-full">
            {/* Progressive Timeline */}
            <div>
              <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                Execution Timeline
                {executionProgress.phase === 'paused' && executionProgress.currentStepIndex === 0 && (
                  <Badge className="bg-blue-600">Press Play to start</Badge>
                )}
              </h3>

              {/* Timeline Steps */}
              <div className="space-y-1.5">
                <AnimatePresence>
                  {executionProgress.visibleSteps.map((step, index) => {
                    const isCurrentStep = index === executionProgress.currentStepIndex - 1;
                    const isOrchestratorStep = step.agentId === 'orchestrator';

                    return (
                      <motion.div
                        key={step.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`p-3 rounded-lg border transition-all ${
                          isCurrentStep
                            ? 'border-blue-500 bg-blue-900/20 ring-2 ring-blue-500'
                            : isOrchestratorStep
                            ? 'border-purple-500/50 bg-purple-900/10'
                            : 'border-slate-700 bg-slate-800'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3 flex-1">
                            {/* Agent Indicator */}
                            <div
                              className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                              style={{ backgroundColor: step.agentColor }}
                            />

                            {/* Step Content */}
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-white font-medium">{step.agentName}</span>
                                <Badge variant="outline" className="text-xs">
                                  {(step.timestamp / 1000).toFixed(1)}s
                                </Badge>
                                {isCurrentStep && (
                                  <Badge className="bg-blue-600 text-xs">Current</Badge>
                                )}
                              </div>

                              <div className="text-sm text-slate-300">{step.action}</div>
                              <div className="text-xs text-slate-500 mt-1">{step.description}</div>
                            </div>
                          </div>

                          {/* Metrics */}
                          <div className="flex items-center gap-4 ml-4">
                            {step.tokensAdded > 0 && (
                              <div className="text-right">
                                <div className="text-green-400 font-mono text-sm">
                                  +{formatNumber(step.tokensAdded)}
                                </div>
                                <div className="text-xs text-slate-500">tokens</div>
                              </div>
                            )}
                            <div className="text-right">
                              <div className="text-white font-mono text-sm">
                                {formatNumber(step.currentContextSize)}
                              </div>
                              <div className="text-xs text-slate-500">context</div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {/* Empty state */}
                {executionProgress.visibleSteps.length === 0 && (
                  <div className="text-center py-12">
                    <Play className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">Click Play to start the execution</p>
                  </div>
                )}
              </div>
            </div>
            </div>

            {/* Right Column: Metrics & Comparison */}
            <div className="overflow-y-auto pl-2 space-y-4 h-full">
            {/* Orchestrator */}
            <Card className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white text-base font-semibold flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  Orchestrator Synthesis
                  <div className="group relative">
                    <HelpCircle className="w-4 h-4 text-slate-400 hover:text-blue-400 cursor-help transition-colors" />
                    <div className="absolute left-0 top-6 w-80 bg-slate-800 border border-blue-500/50 rounded-lg p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 shadow-xl">
                      <div className="text-sm font-semibold text-blue-300 mb-1">💡 Key Insight</div>
                      <div className="text-xs text-slate-300 leading-relaxed">
                        {visibleAgentOutputs.length > 0 ? (
                          <>The orchestrator doesn't re-read files or re-execute actions. It only receives the condensed {formatNumber(progressiveTotalInputTokens)} tokens of outputs from specialists, keeping its context small and focus high!</>
                        ) : (
                          <>The orchestrator will receive condensed outputs from each agent when they complete their work, keeping its context small and focus high!</>
                        )}
                      </div>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <div className="text-sm text-slate-300 mb-3">
                    <strong className="text-purple-300">Receives inputs from all agents:</strong>
                  </div>
                  {visibleAgentOutputs.length === 0 ? (
                    <div className="text-sm text-slate-500 italic py-2">
                      Waiting for agents to complete...
                    </div>
                  ) : (
                    visibleAgentOutputs.map((output) => (
                      <div key={output.agentId} className="flex justify-between items-center py-2 border-b border-slate-700 last:border-0">
                        <span className="text-white">{output.agentName}</span>
                        <Badge className="bg-green-600">{formatNumber(output.tokens)} tokens</Badge>
                      </div>
                    ))
                  )}
                  {visibleAgentOutputs.length > 0 && (
                    <div className="flex justify-between items-center pt-3 mt-3 border-t border-purple-500/30">
                      <span className="text-purple-300 font-semibold">Total Orchestrator Input:</span>
                      <span className="text-xl font-bold text-green-400">
                        {formatNumber(progressiveTotalInputTokens)} tokens
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 rounded-lg p-3">
                    <div className="text-xs text-slate-400">Focus Score</div>
                    <div className="text-2xl font-bold text-green-400">{orchestrator.focusScore}/100</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-3">
                    <div className="text-xs text-slate-400">Confidence</div>
                    <div className="text-2xl font-bold text-blue-400">
                      {(orchestrator.confidence * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comparison */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-base font-semibold">Single Agent vs Multi-Agent Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Single Agent */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingDown className="w-5 h-5 text-red-400" />
                      <h4 className="font-semibold text-red-400">Single Agent Approach</h4>
                    </div>
                    <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Total Context:</span>
                        <span className="text-red-400 font-semibold">
                          {formatNumber(singleAgentApproach.totalContextTokens)}t
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Tools Loaded:</span>
                        <span className="text-red-400 font-semibold">
                          {singleAgentApproach.toolCount}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Focus Score:</span>
                        <span className="text-red-400 font-bold text-lg">
                          {singleAgentApproach.focusScore}/100
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      {singleAgentApproach.warnings.map((warning, idx) => (
                        <div key={idx} className="text-xs text-red-300 flex items-start gap-2">
                          <span>⚠️</span>
                          <span>{warning}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Multi-Agent */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                      <h4 className="font-semibold text-green-400">Multi-Agent Approach</h4>
                    </div>
                    <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-3 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Agents Used:</span>
                        <span className="text-green-400 font-semibold">
                          {multiAgentApproach.agentsUsed}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Orchestrator Input:</span>
                        <span className="text-green-400 font-semibold">
                          {formatNumber(multiAgentApproach.orchestratorInputTokens)}t
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Focus Score:</span>
                        <span className="text-green-400 font-bold text-lg">
                          {multiAgentApproach.orchestratorFocusScore}/100
                        </span>
                      </div>
                    </div>

                    <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-3">
                      <div className="text-sm font-semibold text-purple-300 mb-2">📊 Improvement</div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Token Reduction:</span>
                          <span className="text-purple-400 font-bold">
                            {improvement.tokenReduction.toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Focus Score Gain:</span>
                          <span className="text-purple-400 font-bold">
                            +{improvement.focusScoreGain.toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                <div className="mt-4 bg-blue-900/20 border border-blue-500/30 rounded-lg p-3">
                  <div className="text-sm font-semibold text-blue-300 mb-2">🎯 Why This Works</div>
                  <div className="text-sm text-slate-300">{improvement.explanation}</div>
                </div>
              </CardContent>
            </Card>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-800 border-t border-slate-700 px-4 py-2.5 sticky bottom-0">
            <Button onClick={clearExecution} className="w-full bg-green-600 hover:bg-green-700 text-base py-4">
              ✓ Complete & Continue
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
