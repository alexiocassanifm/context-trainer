'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PerformanceMetrics } from '@/lib/types';

interface ExpectedMetrics {
  focusScore?: { min: number; max: number };
  toolCount?: { min: number; max: number };
  totalTokens?: { min: number; max: number };
}

interface MetricsCheckpointProps {
  expectedMetrics: ExpectedMetrics;
  actualMetrics: PerformanceMetrics;
  onBackClick?: () => void;
}

type MetricStatus = 'on-track' | 'slight-deviation' | 'major-issue';

interface MetricComparison {
  name: string;
  expected: string;
  actual: string;
  status: MetricStatus;
}

export function MetricsCheckpoint({
  expectedMetrics,
  actualMetrics,
  onBackClick,
}: MetricsCheckpointProps) {
  const getStatus = (
    actual: number,
    expected?: { min: number; max: number }
  ): MetricStatus => {
    if (!expected) return 'on-track';

    const { min, max } = expected;
    const tolerance = (max - min) * 0.2; // Allow 20% deviation

    if (actual >= min - tolerance && actual <= max + tolerance) {
      return 'on-track';
    }

    const significantDeviation = Math.abs(actual - ((min + max) / 2)) > (max - min);
    return significantDeviation ? 'major-issue' : 'slight-deviation';
  };

  const formatRange = (range: { min: number; max: number }): string => {
    if (range.min === range.max) return `${range.min}`;
    return `${range.min}-${range.max}`;
  };

  const comparisons: MetricComparison[] = [];

  if (expectedMetrics.focusScore) {
    comparisons.push({
      name: 'Focus Score',
      expected: formatRange(expectedMetrics.focusScore),
      actual: actualMetrics.focusScore.toFixed(0),
      status: getStatus(actualMetrics.focusScore, expectedMetrics.focusScore),
    });
  }

  if (expectedMetrics.toolCount) {
    comparisons.push({
      name: 'Tool Count',
      expected: formatRange(expectedMetrics.toolCount),
      actual: actualMetrics.toolCount.toString(),
      status: getStatus(actualMetrics.toolCount, expectedMetrics.toolCount),
    });
  }

  if (expectedMetrics.totalTokens) {
    comparisons.push({
      name: 'Total Tokens',
      expected: formatRange(expectedMetrics.totalTokens),
      actual: actualMetrics.totalTokens.toLocaleString(),
      status: getStatus(actualMetrics.totalTokens, expectedMetrics.totalTokens),
    });
  }

  const overallStatus = comparisons.every(c => c.status === 'on-track')
    ? 'on-track'
    : comparisons.some(c => c.status === 'major-issue')
    ? 'major-issue'
    : 'slight-deviation';

  const getStatusIcon = (status: MetricStatus) => {
    switch (status) {
      case 'on-track':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'slight-deviation':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'major-issue':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: MetricStatus) => {
    switch (status) {
      case 'on-track':
        return 'border-green-600 bg-green-900/30';
      case 'slight-deviation':
        return 'border-yellow-600 bg-yellow-900/30';
      case 'major-issue':
        return 'border-red-600 bg-red-900/30';
    }
  };

  const getStatusMessage = (status: MetricStatus) => {
    switch (status) {
      case 'on-track':
        return {
          title: 'Great! Your metrics match expectations',
          subtitle: "You're on the right track. Keep following the steps!",
          icon: <CheckCircle className="w-6 h-6 text-green-500" />,
        };
      case 'slight-deviation':
        return {
          title: 'Close, but slightly off track',
          subtitle: 'Your metrics are close but not quite matching. Review the previous step.',
          icon: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
        };
      case 'major-issue':
        return {
          title: "Your metrics don't match",
          subtitle: 'Did you complete the previous steps? Try going back to review.',
          icon: <AlertCircle className="w-6 h-6 text-red-500" />,
        };
    }
  };

  const statusMessage = getStatusMessage(overallStatus);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`border-2 ${getStatusColor(overallStatus)}`}>
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <span className="text-2xl">📊</span>
            Metrics Checkpoint
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Overall Status Message */}
          <div className="flex items-start gap-3 p-3 bg-slate-800/50 rounded-lg">
            {statusMessage.icon}
            <div className="flex-1">
              <p className="text-white font-semibold">{statusMessage.title}</p>
              <p className="text-slate-300 text-sm mt-1">{statusMessage.subtitle}</p>
            </div>
          </div>

          {/* Metric Comparisons */}
          <div className="space-y-3">
            {comparisons.map((comparison, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg"
              >
                <div className="flex-1">
                  <p className="text-slate-300 text-sm font-medium">{comparison.name}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <div>
                      <span className="text-xs text-slate-500">Expected: </span>
                      <span className="text-white font-mono">{comparison.expected}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">Actual: </span>
                      <span className="text-white font-mono">{comparison.actual}</span>
                    </div>
                  </div>
                </div>
                {getStatusIcon(comparison.status)}
              </div>
            ))}
          </div>

          {/* Action Button */}
          {overallStatus !== 'on-track' && onBackClick && (
            <Button
              onClick={onBackClick}
              variant="outline"
              className="w-full border-blue-500 text-blue-400 hover:bg-blue-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Review Previous Step
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
