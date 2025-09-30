'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, FileText, MessageSquare, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ErrorChainConfig, ErrorChainNode, ContextItem } from '@/lib/types';

interface ErrorChainVisualizerProps {
  config: ErrorChainConfig;
  contextItems: ContextItem[];
  animated?: boolean;
}

export function ErrorChainVisualizer({ config, contextItems, animated = true }: ErrorChainVisualizerProps) {
  const [visibleNodes, setVisibleNodes] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Check if there are any poisoned documents in the current context
  const hasPoisonedContent = contextItems.some((item) => item.poisoned);

  useEffect(() => {
    if (animated && isPlaying && visibleNodes < config.nodes.length) {
      const timer = setTimeout(() => {
        setVisibleNodes((prev) => prev + 1);
      }, 800);
      return () => clearTimeout(timer);
    } else if (visibleNodes >= config.nodes.length && isPlaying) {
      setIsPlaying(false);
    }
  }, [animated, isPlaying, visibleNodes, config.nodes.length]);

  const handlePlay = () => {
    if (visibleNodes >= config.nodes.length) {
      setVisibleNodes(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setVisibleNodes(0);
    setIsPlaying(false);
  };

  const showAllNodes = () => {
    setVisibleNodes(config.nodes.length);
    setIsPlaying(false);
  };

  const getNodeIcon = (node: ErrorChainNode) => {
    switch (node.type) {
      case 'document':
        return <FileText className="w-5 h-5" />;
      case 'query':
        return <MessageSquare className="w-5 h-5" />;
      case 'response':
        return node.isPoisoned ? (
          <AlertTriangle className="w-5 h-5" />
        ) : (
          <CheckCircle className="w-5 h-5" />
        );
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getNodeColor = (node: ErrorChainNode) => {
    if (node.isPoisoned) return 'bg-red-600 border-red-500';
    if (node.type === 'document') return 'bg-blue-600 border-blue-500';
    if (node.type === 'query') return 'bg-purple-600 border-purple-500';
    return 'bg-green-600 border-green-500';
  };

  const nodesToShow = animated ? visibleNodes : config.nodes.length;

  // If no poisoned content, show clean chain (all responses are correct)
  if (!hasPoisonedContent) {
    const cleanNodes: ErrorChainNode[] = [
      {
        id: 'doc-clean',
        label: 'Correct Roadmap',
        type: 'document',
        isPoisoned: false,
        content: 'Enterprise SaaS launch Q3 2025, B2B focus',
      },
      {
        id: 'query-1',
        label: 'Query 1',
        type: 'query',
        content: 'What is our product strategy?',
      },
      {
        id: 'response-1',
        label: 'Response 1',
        type: 'response',
        isPoisoned: false,
        content: 'Focus on enterprise SaaS with B2B partnerships',
      },
      {
        id: 'query-2',
        label: 'Query 2',
        type: 'query',
        content: 'What should we prioritize?',
      },
      {
        id: 'response-2',
        label: 'Response 2',
        type: 'response',
        isPoisoned: false,
        content: 'Enterprise sales team and API integrations',
      },
      {
        id: 'query-3',
        label: 'Query 3',
        type: 'query',
        content: 'How should we allocate budget?',
      },
      {
        id: 'response-3',
        label: 'Response 3',
        type: 'response',
        isPoisoned: false,
        content: 'Invest in enterprise infrastructure and security',
      },
    ];

    const cleanConnections: [number, number][] = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ];

    const cleanNodesToShow = animated ? visibleNodes : cleanNodes.length;

    return (
      <Card className="bg-slate-700 border-slate-600 mt-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-lg">Clean Reasoning Chain ✓</CardTitle>
            <div className="flex gap-2">
              {animated && (
                <>
                  <Button
                    onClick={handlePlay}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700"
                    disabled={isPlaying && visibleNodes < cleanNodes.length}
                  >
                    {isPlaying ? 'Playing...' : visibleNodes >= cleanNodes.length ? 'Replay' : 'Play'}
                  </Button>
                  <Button
                    onClick={showAllNodes}
                    size="sm"
                    variant="outline"
                    disabled={visibleNodes >= cleanNodes.length}
                  >
                    Show All
                  </Button>
                  <Button
                    onClick={handleReset}
                    size="sm"
                    variant="outline"
                    disabled={visibleNodes === 0}
                  >
                    Reset
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Educational Context */}
          <div className="bg-green-900/20 border border-green-700 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <p className="text-green-200 text-sm">
                <strong>Clean Context:</strong> With correct documents, each response builds on accurate information. No error propagation occurs!
              </p>
            </div>
          </div>

          {/* Node Chain */}
          <div className="space-y-3">
            {cleanNodes.slice(0, cleanNodesToShow).map((node, index) => {
              const connection = cleanConnections.find(([from]) => from === index);
              const hasConnection = connection && connection[1] < cleanNodesToShow;

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative"
                >
                  {/* Node Card */}
                  <div className={`p-4 rounded-lg border-2 ${getNodeColor(node)} bg-opacity-90`}>
                    <div className="flex items-start gap-3">
                      <div className="text-white flex-shrink-0 mt-0.5">
                        {getNodeIcon(node)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-white font-semibold">{node.label}</span>
                          <Badge variant="outline" className="text-xs border-white text-white">
                            {node.type}
                          </Badge>
                          {node.type === 'response' && (
                            <Badge variant="outline" className="text-xs border-green-400 text-green-400">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Correct
                            </Badge>
                          )}
                        </div>
                        <p className="text-slate-100 text-sm">{node.content}</p>
                      </div>
                    </div>
                  </div>

                  {/* Connection Arrow */}
                  {hasConnection && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                      className="flex justify-center my-2"
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-0.5 h-6 bg-green-500"></div>
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-green-500"></div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Summary Stats */}
          {cleanNodesToShow === cleanNodes.length && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-900/20 border border-green-700 rounded-lg p-4"
            >
              <h4 className="text-green-300 font-semibold mb-2">Clean Chain Summary</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-400">Total Nodes:</span>
                  <span className="text-white ml-2 font-mono">{cleanNodes.length}</span>
                </div>
                <div>
                  <span className="text-slate-400">Poisoned Nodes:</span>
                  <span className="text-green-400 ml-2 font-mono">0</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400">Accuracy Rate:</span>
                  <span className="text-green-400 ml-2 font-mono">100%</span>
                </div>
              </div>
              <p className="text-green-200 text-xs mt-3">
                <strong>✓ Key Lesson:</strong> With clean context, reasoning chains remain accurate throughout. Each query builds on correct information. Compare this to the poisoned version (use "Back" to add a poisoned document)!
              </p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-700 border-slate-600 mt-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white text-lg">Error Propagation Chain</CardTitle>
          <div className="flex gap-2">
            {animated && (
              <>
                <Button
                  onClick={handlePlay}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={isPlaying && visibleNodes < config.nodes.length}
                >
                  {isPlaying ? 'Playing...' : visibleNodes >= config.nodes.length ? 'Replay' : 'Play'}
                </Button>
                <Button
                  onClick={showAllNodes}
                  size="sm"
                  variant="outline"
                  disabled={visibleNodes >= config.nodes.length}
                >
                  Show All
                </Button>
                <Button
                  onClick={handleReset}
                  size="sm"
                  variant="outline"
                  disabled={visibleNodes === 0}
                >
                  Reset
                </Button>
              </>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Educational Context */}
        <div className="bg-slate-800 p-3 rounded-lg border border-slate-600">
          <p className="text-slate-300 text-sm">
            Watch how a single poisoned document corrupts every subsequent response. Each query builds on previous incorrect information, creating a cascading failure.
          </p>
        </div>

        {/* Node Chain */}
        <div className="space-y-3">
          {config.nodes.slice(0, nodesToShow).map((node, index) => {
            const connection = config.connections.find(([from]) => from === index);
            const hasConnection = connection && connection[1] < nodesToShow;

            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                {/* Node Card */}
                <div
                  className={`p-4 rounded-lg border-2 ${getNodeColor(node)} bg-opacity-90`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-white flex-shrink-0 mt-0.5">
                      {getNodeIcon(node)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-white font-semibold">{node.label}</span>
                        <Badge
                          variant="outline"
                          className="text-xs border-white text-white"
                        >
                          {node.type}
                        </Badge>
                        {node.isPoisoned && (
                          <Badge variant="destructive" className="text-xs">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Poisoned
                          </Badge>
                        )}
                      </div>
                      <p className="text-slate-100 text-sm">{node.content}</p>
                    </div>
                  </div>
                </div>

                {/* Connection Arrow */}
                {hasConnection && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    className="flex justify-center my-2"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-0.5 h-6 bg-slate-500"></div>
                      <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-slate-500"></div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Summary Stats */}
        {nodesToShow === config.nodes.length && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-900/20 border border-red-700 rounded-lg p-4"
          >
            <h4 className="text-red-300 font-semibold mb-2">Propagation Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-slate-400">Total Nodes:</span>
                <span className="text-white ml-2 font-mono">{config.nodes.length}</span>
              </div>
              <div>
                <span className="text-slate-400">Poisoned Nodes:</span>
                <span className="text-red-400 ml-2 font-mono">
                  {config.nodes.filter((n) => n.isPoisoned).length}
                </span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400">Corruption Rate:</span>
                <span className="text-red-400 ml-2 font-mono">
                  {Math.round((config.nodes.filter((n) => n.isPoisoned).length / config.nodes.length) * 100)}%
                </span>
              </div>
            </div>
            <p className="text-red-200 text-xs mt-3">
              <strong>⚠️ Key Lesson:</strong> Once context is poisoned, every subsequent reasoning step inherits the error. The only solution is to reset context and start fresh with correct information.
            </p>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
