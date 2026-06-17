'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useSimulatorStore } from '@/store/simulator-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  CONTEXT_TYPE_COLORS,
  CONTEXT_TYPE_LABELS,
  TOKEN_LIMITS,
} from '@/lib/types';
import { formatNumber, calculatePercentage } from '@/lib/utils';
import { getTokenDistribution } from '@/lib/context-calculator';

export function ContextVisualizer() {
  const t = useTranslations('simulator.metrics');
  const tStatus = useTranslations('common.status');
  const { contextItems, totalTokens, metrics } = useSimulatorStore();

  const tokenPercentage = calculatePercentage(totalTokens, TOKEN_LIMITS.max);
  const distribution = getTokenDistribution(contextItems);

  const getStatusColor = () => {
    if (totalTokens >= TOKEN_LIMITS.critical) return 'bg-red-500';
    if (totalTokens >= TOKEN_LIMITS.warning) return 'bg-amber-500';
    if (totalTokens >= 100000) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStatusIcon = () => {
    if (totalTokens >= TOKEN_LIMITS.critical)
      return <XCircle className="w-5 h-5 text-red-500" />;
    if (totalTokens >= TOKEN_LIMITS.warning)
      return <AlertTriangle className="w-5 h-5 text-amber-500 pulse-warning" />;
    return <CheckCircle className="w-5 h-5 text-green-500" />;
  };

  const getStatusText = () => {
    if (totalTokens >= TOKEN_LIMITS.critical) return tStatus('critical');
    if (totalTokens >= TOKEN_LIMITS.warning) return tStatus('warning');
    if (totalTokens >= 100000) return tStatus('caution');
    return tStatus('optimal');
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{t('contextStatus')}</CardTitle>
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="font-semibold text-sm">{getStatusText()}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Token Counter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{t('totalTokens')}</span>
            <span className="text-2xl font-bold">
              {formatNumber(totalTokens)}
              <span className="text-sm text-muted-foreground ml-2">
                / {formatNumber(TOKEN_LIMITS.max)}
              </span>
            </span>
          </div>
          <Progress value={tokenPercentage} className="h-3" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0</span>
            <span className="text-amber-500">{formatNumber(TOKEN_LIMITS.warning)}</span>
            <span className="text-red-500">{formatNumber(TOKEN_LIMITS.critical)}</span>
            <span>{formatNumber(TOKEN_LIMITS.max)}</span>
          </div>
        </div>

        {/* Segmented Bar Chart */}
        <div className="space-y-2">
          <span className="text-sm font-medium">{t('contextBreakdown')}</span>
          <div className="w-full h-8 flex rounded-lg overflow-hidden">
            {Object.entries(distribution).map(([type, tokens]) => {
              if (tokens === 0) return null;
              const width = calculatePercentage(tokens, totalTokens);

              return (
                <motion.div
                  key={type}
                  initial={{ width: 0 }}
                  animate={{ width: `${width}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className={`${
                    CONTEXT_TYPE_COLORS[type as keyof typeof CONTEXT_TYPE_COLORS]
                  } flex items-center justify-center text-xs font-semibold text-white`}
                  title={`${CONTEXT_TYPE_LABELS[type as keyof typeof CONTEXT_TYPE_LABELS]}: ${formatNumber(
                    tokens
                  )} tokens (${width}%)`}
                >
                  {width > 10 && `${width}%`}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(distribution).map(([type, tokens]) => (
            <div key={type} className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded ${
                  CONTEXT_TYPE_COLORS[type as keyof typeof CONTEXT_TYPE_COLORS]
                }`}
              />
              <span className="text-xs">
                {CONTEXT_TYPE_LABELS[type as keyof typeof CONTEXT_TYPE_LABELS]}:{' '}
                {formatNumber(tokens)}
              </span>
            </div>
          ))}
        </div>

        {/* Skills Detail (if any skills present) */}
        {contextItems.some(item => item.type === 'skill') && (
          <div className="border-t pt-4 space-y-2">
            <span className="text-sm font-medium">{t('skillsLoaded')}</span>
            <div className="space-y-2">
              {contextItems
                .filter(item => item.type === 'skill' && item.skill)
                .map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs bg-cyan-500/10 p-2 rounded border border-cyan-500/30">
                    <span className="font-medium text-cyan-300">{item.name}</span>
                    <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500 text-xs">
                      {item.skill?.tier === 1 && t('tier1Metadata')}
                      {item.skill?.tier === 2 && t('tier2Instructions')}
                      {item.skill?.tier === 3 && t('tier3Resources')}
                    </Badge>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Performance Metrics */}
        <div className="border-t pt-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-xs text-muted-foreground">{t('focusScore')}</span>
              <div className="flex items-center gap-2 mt-1">
                <Progress value={metrics.focusScore} className="h-2 flex-1" />
                <span className="text-sm font-semibold">{metrics.focusScore}</span>
              </div>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">{t('relevanceRatio')}</span>
              <div className="flex items-center gap-2 mt-1">
                <Progress value={metrics.relevanceRatio} className="h-2 flex-1" />
                <span className="text-sm font-semibold">{metrics.relevanceRatio}%</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs text-muted-foreground">{t('toolCount')}</span>
            <div className="mt-1 text-sm font-semibold">
              {metrics.toolCount}
              <span className="text-xs text-muted-foreground ml-2">
                ({t('optimalRange', { min: metrics.optimalToolRange[0], max: metrics.optimalToolRange[1] })})
              </span>
            </div>
          </div>
        </div>

        {/* Warnings */}
        {metrics.warnings.length > 0 && (
          <div className="border-t pt-4 space-y-2">
            <span className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              {t('activeWarnings')}
            </span>
            <div className="space-y-1">
              {metrics.warnings.map((warning, index) => (
                <Badge
                  key={index}
                  variant={warning.includes('CRITICAL') ? 'destructive' : 'secondary'}
                  className="w-full justify-start text-xs py-2"
                >
                  {warning}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
