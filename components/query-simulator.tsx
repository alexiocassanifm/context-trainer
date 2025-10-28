'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Loader2, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { QuerySimulationConfig, ContextItem, SimulatedQuery } from '@/lib/types';
import { generateId } from '@/lib/utils';

interface QuerySimulatorProps {
  config: QuerySimulationConfig;
  contextItems: ContextItem[];
  onQueryExecuted: (query: SimulatedQuery) => void;
}

export function QuerySimulator({ config, contextItems, onQueryExecuted }: QuerySimulatorProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [showClean, setShowClean] = useState(false);
  const [executionSnapshot, setExecutionSnapshot] = useState<{
    isPoisoned: boolean;
    timestamp: number;
  } | null>(null);

  // Reset state when config.query changes (new step)
  useEffect(() => {
    setHasRun(false);
    setShowClean(false);
    setExecutionSnapshot(null);
    setIsRunning(false);
  }, [config.query]);

  // Determine if context is corrupted based on failure mode
  const isContextCorrupted = () => {
    const failureMode = config.failureMode || 'poisoning'; // Default to poisoning for backward compatibility

    if (failureMode === 'poisoning') {
      return contextItems.some((item) => item.poisoned);
    } else if (failureMode === 'tool-overload') {
      const toolCount = contextItems.filter((item) => item.type === 'tool').length;
      const threshold = config.toolThreshold || 20; // Default threshold
      return toolCount > threshold;
    } else if (failureMode === 'document-overload') {
      // Calculate total tokens
      const totalTokens = contextItems.reduce((sum, item) => {
        if (item.type === 'skill' && item.skill) {
          // For skills, count based on tier
          if (item.skill.tier === 1) return sum + item.skill.metadataTokens;
          return sum + item.skill.metadataTokens + item.skill.instructionsTokens;
        }
        return sum + item.tokens;
      }, 0);
      const threshold = config.tokenThreshold || 100000; // Default to 100k tokens
      return totalTokens > threshold;
    }

    return false;
  };

  // Current context state (for badge display before execution)
  const hasPoisonedContent = isContextCorrupted();

  // State at execution time (frozen after query runs)
  const displayedIsPoisoned = executionSnapshot?.isPoisoned ?? false;

  const handleRunQuery = async () => {
    // Capture the corrupted state at execution time
    const isCorruptedAtExecution = isContextCorrupted();

    setIsRunning(true);
    setHasRun(false);

    // Store execution snapshot
    setExecutionSnapshot({
      isPoisoned: isCorruptedAtExecution,
      timestamp: Date.now(),
    });

    // Simulate query execution delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const query: SimulatedQuery = {
      id: generateId(),
      query: config.query,
      response: isCorruptedAtExecution ? config.corruptedOutput : config.expectedOutput,
      isPoisoned: isCorruptedAtExecution,
      timestamp: Date.now(),
    };

    onQueryExecuted(query);
    setIsRunning(false);
    setHasRun(true);
  };

  return (
    <Card className="bg-slate-700 border-slate-600 mt-4">
      <CardContent className="p-4 space-y-4">
        {/* Query Display */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-blue-400 border-blue-400">
              Query
            </Badge>
            {hasPoisonedContent && (
              <Badge variant="destructive" className="text-xs">
                <AlertTriangle className="w-3 h-3 mr-1" />
                {config.failureMode === 'tool-overload' && 'Tool Overload'}
                {config.failureMode === 'document-overload' && 'Document Overload'}
                {(!config.failureMode || config.failureMode === 'poisoning') && 'Poisoned Context'}
              </Badge>
            )}
          </div>
          <div className="bg-slate-800 p-3 rounded-lg">
            <p className="text-white font-mono text-sm">&quot;{config.query}&quot;</p>
          </div>
        </div>

        {/* Run Button */}
        {!hasRun && (
          <Button
            onClick={handleRunQuery}
            disabled={isRunning}
            className="w-full bg-blue-600 hover:bg-blue-700"
            size="lg"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Executing Query...
              </>
            ) : (
              <>
                <PlayCircle className="w-5 h-5 mr-2" />
                Run Query
              </>
            )}
          </Button>
        )}

        {/* Response Display */}
        <AnimatePresence>
          {hasRun && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <Badge
                  variant="outline"
                  className={displayedIsPoisoned ? 'text-red-400 border-red-400' : 'text-green-400 border-green-400'}
                >
                  {displayedIsPoisoned ? 'Corrupted Response' : 'Clean Response'}
                </Badge>
                {config.showComparison && displayedIsPoisoned && (
                  <Button
                    onClick={() => setShowClean(!showClean)}
                    size="sm"
                    variant="outline"
                    className="text-xs"
                  >
                    {showClean ? 'Hide' : 'Show'} Clean Output
                  </Button>
                )}
              </div>

              {/* Response (frozen at execution time) */}
              <div className={`bg-slate-800 p-4 rounded-lg border-2 ${
                displayedIsPoisoned ? 'border-red-500' : 'border-green-500'
              }`}>
                <div className="flex items-start gap-2">
                  {displayedIsPoisoned ? (
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  )}
                  <p className="text-slate-200 text-sm leading-relaxed">
                    {displayedIsPoisoned ? config.corruptedOutput : config.expectedOutput}
                  </p>
                </div>
              </div>

              {/* Clean Output Comparison */}
              {config.showComparison && displayedIsPoisoned && showClean && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-800 p-4 rounded-lg border-2 border-green-500"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-green-400 font-semibold text-xs mb-2">Expected Clean Output:</p>
                      <p className="text-slate-200 text-sm leading-relaxed">
                        {config.expectedOutput}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Educational Note */}
              {displayedIsPoisoned && (
                <div className="bg-amber-900/20 border border-amber-700 rounded-lg p-3">
                  <p className="text-amber-200 text-xs">
                    <strong>⚠️ Notice:</strong> {
                      config.failureMode === 'tool-overload'
                        ? 'Having too many tools causes analysis paralysis - the AI becomes confused about which tools to use, leading to slower, scattered responses.'
                        : 'The poisoned document in your context caused the AI to generate incorrect information. This demonstrates how corrupted data propagates through reasoning.'
                    }
                  </p>
                </div>
              )}

              {/* Reset Button */}
              <Button
                onClick={() => {
                  setHasRun(false);
                  setShowClean(false);
                  setExecutionSnapshot(null);
                }}
                variant="outline"
                size="sm"
                className="w-full"
              >
                Run Again
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
