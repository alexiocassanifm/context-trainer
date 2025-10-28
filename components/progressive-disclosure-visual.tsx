'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, ChevronRight, Database, FileCode, FolderOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ProgressiveDisclosureConfig } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProgressiveDisclosureVisualProps {
  config: ProgressiveDisclosureConfig;
}

type TierState = {
  skillIndex: number;
  tier: 1 | 2 | 3;
  tokensLoaded: number;
};

export function ProgressiveDisclosureVisual({ config }: ProgressiveDisclosureVisualProps) {
  const [currentState, setCurrentState] = useState<TierState>({ skillIndex: 0, tier: 1, tokensLoaded: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // For comparison mode
  const traditionalTotal = config.traditionalTokens || 0;
  const skillsTotal = config.skills.reduce((sum, s) => sum + s.metadataTokens, 0);

  useEffect(() => {
    if (!isPlaying || isComplete) return;

    const timer = setTimeout(() => {
      const { skillIndex, tier } = currentState;
      const skill = config.skills[skillIndex];

      if (!skill) return;

      if (tier === 1) {
        // Move to tier 2
        setCurrentState({
          skillIndex,
          tier: 2,
          tokensLoaded: skill.metadataTokens + skill.instructionsTokens,
        });
      } else if (tier === 2) {
        // Move to tier 3
        setCurrentState({
          skillIndex,
          tier: 3,
          tokensLoaded: skill.metadataTokens + skill.instructionsTokens, // Resources NOT loaded
        });
      } else if (tier === 3) {
        // Skill completed - pause here (on tier 3) before moving to next
        if (skillIndex < config.skills.length - 1) {
          // Auto-pause after skill completes all 3 tiers
          setIsPlaying(false);
        } else {
          // Last skill completed - mark as complete
          setIsComplete(true);
          setIsPlaying(false);
        }
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [isPlaying, currentState, config.skills, isComplete]);

  const handlePlay = () => {
    if (isComplete) {
      handleReset();
      return;
    }

    // If we're on tier 3 and there's another skill, move to next skill first
    if (currentState.tier === 3 && currentState.skillIndex < config.skills.length - 1) {
      setCurrentState({
        skillIndex: currentState.skillIndex + 1,
        tier: 1,
        tokensLoaded: config.skills
          .slice(0, currentState.skillIndex + 2)
          .reduce((sum, s) => sum + s.metadataTokens, 0),
      });
    }

    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleReset = () => {
    setCurrentState({ skillIndex: 0, tier: 1, tokensLoaded: config.skills[0]?.metadataTokens || 0 });
    setIsPlaying(false);
    setIsComplete(false);
  };

  if (config.mode === 'comparison') {
    return (
      <Card className="border-2 border-cyan-500/30 bg-slate-900/50">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-400" />
            Progressive Disclosure Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Traditional Approach */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-red-400">Traditional Approach</h3>
                <Badge variant="destructive">All Upfront</Badge>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4 border-2 border-red-500/30">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Documentation Loaded:</span>
                    <span className="font-mono text-lg text-red-400">{(traditionalTotal / 1000).toFixed(0)}k</span>
                  </div>
                  <Progress value={100} className="h-3 bg-slate-700" />
                  <div className="pt-2 border-t border-slate-700">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Focus Score:</span>
                      <span className="font-semibold text-red-400">25 (Critical)</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-400 space-y-1">
                <p>⚠️ All documentation loaded immediately</p>
                <p>⚠️ Massive context before any work</p>
                <p>⚠️ Slow, confused responses</p>
              </div>
            </div>

            {/* Skills Approach */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-cyan-400">Skills Approach</h3>
                <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500">Progressive</Badge>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4 border-2 border-cyan-500/30">
                <div className="space-y-3">
                  {config.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs">
                      <div className={cn('w-2 h-2 rounded-full', skill.color)} />
                      <span className="text-slate-300 flex-1">{skill.name}</span>
                      <span className="font-mono text-cyan-400">{(skill.metadataTokens / 1000).toFixed(1)}k</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-slate-700">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-300">Metadata Only:</span>
                      <span className="font-mono text-lg text-cyan-400">{(skillsTotal / 1000).toFixed(1)}k</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-700">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Focus Score:</span>
                      <span className="font-semibold text-cyan-400">88 (Excellent)</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-slate-400 space-y-1">
                <p>✓ Only metadata loaded initially</p>
                <p>✓ {((1 - skillsTotal / traditionalTotal) * 100).toFixed(0)}% token reduction</p>
                <p>✓ Fast, focused responses</p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
            <p className="text-sm text-cyan-100">
              <strong>The Revolution:</strong> Skills load progressively (Metadata → Instructions → Resources).
              You get unlimited power without context penalties!
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Animation mode
  const currentSkill = config.skills[currentState.skillIndex];
  if (!currentSkill) return null;

  return (
    <Card className="border-2 border-cyan-500/30 bg-slate-900/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-400" />
            Progressive Disclosure: {currentSkill.name}
          </CardTitle>
          <div className="flex gap-2">
            {!isPlaying ? (
              <Button onClick={handlePlay} size="sm" variant="outline" className="gap-2">
                <Play className="w-4 h-4" />
                {isComplete ? 'Replay' : 'Play'}
              </Button>
            ) : (
              <Button onClick={handlePause} size="sm" variant="outline" className="gap-2">
                <Pause className="w-4 h-4" />
                Pause
              </Button>
            )}
            <Button onClick={handleReset} size="sm" variant="outline" className="gap-2">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Tier Visualization */}
        <div className="grid grid-cols-3 gap-4">
          {/* Tier 1: Metadata */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: currentState.tier >= 1 ? 1 : 0.3,
              scale: currentState.tier >= 1 ? 1 : 0.9,
            }}
            className={cn(
              'p-4 rounded-lg border-2 transition-all',
              currentState.tier >= 1
                ? 'bg-blue-500/20 border-blue-500'
                : 'bg-slate-800/30 border-slate-700'
            )}
          >
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-4 h-4 text-blue-400" />
              <h3 className="font-semibold text-sm">Tier 1: Metadata</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Name & Description</span>
                {currentState.tier >= 1 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-mono text-blue-400"
                  >
                    {currentSkill.metadataTokens} tokens
                  </motion.span>
                )}
              </div>
              {currentState.tier >= 1 && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.5 }}
                  className="h-2 bg-blue-500 rounded-full"
                />
              )}
            </div>
          </motion.div>

          {/* Tier 2: Instructions */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: currentState.tier >= 2 ? 1 : 0.3,
              scale: currentState.tier >= 2 ? 1 : 0.9,
            }}
            className={cn(
              'p-4 rounded-lg border-2 transition-all',
              currentState.tier >= 2
                ? 'bg-green-500/20 border-green-500'
                : 'bg-slate-800/30 border-slate-700'
            )}
          >
            <div className="flex items-center gap-2 mb-3">
              <FileCode className="w-4 h-4 text-green-400" />
              <h3 className="font-semibold text-sm">Tier 2: Instructions</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Full Prompt & Logic</span>
                {currentState.tier >= 2 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-mono text-green-400"
                  >
                    {currentSkill.instructionsTokens} tokens
                  </motion.span>
                )}
              </div>
              {currentState.tier >= 2 && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.5 }}
                  className="h-2 bg-green-500 rounded-full"
                />
              )}
            </div>
          </motion.div>

          {/* Tier 3: Resources */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: currentState.tier >= 3 ? 1 : 0.3,
              scale: currentState.tier >= 3 ? 1 : 0.9,
            }}
            className={cn(
              'p-4 rounded-lg border-2 transition-all',
              currentState.tier >= 3
                ? 'bg-purple-500/20 border-purple-500'
                : 'bg-slate-800/30 border-slate-700'
            )}
          >
            <div className="flex items-center gap-2 mb-3">
              <FolderOpen className="w-4 h-4 text-purple-400" />
              <h3 className="font-semibold text-sm">Tier 3: Resources</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Files & Templates</span>
                {currentState.tier >= 3 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-mono text-purple-400 line-through"
                  >
                    {(currentSkill.resourcesSize / 1000).toFixed(0)}k tokens
                  </motion.span>
                )}
              </div>
              {currentState.tier >= 3 && (
                <>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.5 }}
                    className="h-2 bg-purple-500/30 rounded-full border border-purple-500 border-dashed"
                  />
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-purple-300"
                  >
                    Accessed via filesystem - NOT loaded into context!
                  </motion.p>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Current State Display */}
        <div className="bg-slate-800/50 rounded-lg p-4 border border-cyan-500/30">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-cyan-400">Context Usage</h3>
            <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500">
              {currentState.tier === 1 && 'Loading Metadata...'}
              {currentState.tier === 2 && 'Triggered - Loading Instructions...'}
              {currentState.tier === 3 && 'Accessing Resources...'}
              {isComplete && 'Complete'}
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">Tokens Loaded:</span>
              <span className="font-mono text-2xl text-cyan-400">
                {currentState.tokensLoaded.toLocaleString()}
              </span>
            </div>
            {currentState.tier === 3 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-slate-400 space-y-1"
              >
                <p>✓ Metadata: {currentSkill.metadataTokens} tokens</p>
                <p>✓ Instructions: {currentSkill.instructionsTokens} tokens</p>
                <p>✓ Resources: {(currentSkill.resourcesSize / 1000).toFixed(0)}k accessed (0 tokens loaded)</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Progress Indicator */}
        {config.skills.length > 1 && (
          <div className="flex items-center gap-2">
            {config.skills.map((skill, idx) => (
              <div key={idx} className="flex-1">
                <div className="flex items-center gap-1 mb-1">
                  <div className={cn('w-2 h-2 rounded-full', skill.color)} />
                  <span className="text-xs text-slate-400">{skill.name}</span>
                </div>
                <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: idx < currentState.skillIndex ? '100%' :
                             idx === currentState.skillIndex ? `${(currentState.tier / 3) * 100}%` :
                             '0%'
                    }}
                    className={cn('h-full', skill.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Box */}
        <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
          <p className="text-sm text-cyan-100">
            <strong>Key Insight:</strong> Skills load in 3 tiers. Tier 1 is always loaded (minimal cost).
            Tier 2 loads when triggered. Tier 3 resources are accessed without context penalty!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
