import {
  ContextItem,
  PerformanceMetrics,
  TOKEN_LIMITS,
  OPTIMAL_TOOL_RANGE,
  CONTEXT_DEGRADATION_THRESHOLD,
} from './types';

export function calculateTotalTokens(items: ContextItem[]): number {
  return items.reduce((sum, item) => sum + item.tokens, 0);
}

export function calculateRelevantTokens(items: ContextItem[]): number {
  return items
    .filter(item => item.relevant !== false)
    .reduce((sum, item) => sum + item.tokens, 0);
}

export function calculateIrrelevantTokens(items: ContextItem[]): number {
  return items
    .filter(item => item.relevant === false)
    .reduce((sum, item) => sum + item.tokens, 0);
}

export function calculateRelevanceRatio(
  relevantTokens: number,
  totalTokens: number
): number {
  if (totalTokens === 0) return 100;
  return Math.round((relevantTokens / totalTokens) * 100);
}

export function countToolsInContext(items: ContextItem[]): number {
  return items.filter(item => item.type === 'tool').length;
}

export function calculateFocusScore(
  toolCount: number,
  relevanceRatio: number,
  totalTokens: number
): number {
  let score = 100;

  // Penalize for too many or too few tools
  if (toolCount < OPTIMAL_TOOL_RANGE[0]) {
    score -= (OPTIMAL_TOOL_RANGE[0] - toolCount) * 5;
  } else if (toolCount > OPTIMAL_TOOL_RANGE[1]) {
    score -= (toolCount - OPTIMAL_TOOL_RANGE[1]) * 3;
  }

  // Penalize for low relevance ratio
  if (relevanceRatio < 80) {
    score -= (80 - relevanceRatio) * 0.5;
  }

  // Penalize for excessive context size
  if (totalTokens > CONTEXT_DEGRADATION_THRESHOLD) {
    const excess = totalTokens - CONTEXT_DEGRADATION_THRESHOLD;
    const penaltyFactor = excess / 10000;
    score -= penaltyFactor * 2;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function generateWarnings(
  totalTokens: number,
  toolCount: number,
  relevanceRatio: number,
  items: ContextItem[]
): string[] {
  const warnings: string[] = [];

  // Token-based warnings
  if (totalTokens >= TOKEN_LIMITS.critical) {
    warnings.push('CRITICAL: Context size exceeds 180k tokens. Expect severe degradation.');
  } else if (totalTokens >= TOKEN_LIMITS.warning) {
    warnings.push('WARNING: Context approaching 150k tokens. Performance may degrade.');
  } else if (totalTokens >= CONTEXT_DEGRADATION_THRESHOLD) {
    warnings.push('Context size above 32k tokens. Consider summarization or pruning.');
  }

  // Tool-based warnings
  if (toolCount > OPTIMAL_TOOL_RANGE[1]) {
    warnings.push(
      `Too many tools loaded (${toolCount}). Optimal range is ${OPTIMAL_TOOL_RANGE[0]}-${OPTIMAL_TOOL_RANGE[1]}.`
    );
  } else if (toolCount < OPTIMAL_TOOL_RANGE[0] && toolCount > 0) {
    warnings.push('Very few tools loaded. May lack necessary capabilities.');
  }

  // Relevance warnings
  if (relevanceRatio < 50) {
    warnings.push('Over 50% of context is irrelevant. Consider removing unnecessary items.');
  } else if (relevanceRatio < 70) {
    warnings.push('Relevance ratio below 70%. Context contains distracting information.');
  }

  // Poisoning warnings
  const poisonedItems = items.filter(item => item.poisoned);
  if (poisonedItems.length > 0) {
    warnings.push(
      `POISONED CONTENT detected in ${poisonedItems.length} item(s). All subsequent reasoning may be corrupted.`
    );
  }

  // Check for context clash (conflicting information)
  const documentItems = items.filter(item => item.type === 'document');
  if (documentItems.length > 10) {
    warnings.push('Many documents loaded. Risk of conflicting information increasing.');
  }

  return warnings;
}

export function calculatePerformanceMetrics(items: ContextItem[]): PerformanceMetrics {
  const totalTokens = calculateTotalTokens(items);
  const relevantTokens = calculateRelevantTokens(items);
  const irrelevantTokens = calculateIrrelevantTokens(items);
  const relevanceRatio = calculateRelevanceRatio(relevantTokens, totalTokens);
  const toolCount = countToolsInContext(items);
  const focusScore = calculateFocusScore(toolCount, relevanceRatio, totalTokens);
  const warnings = generateWarnings(totalTokens, toolCount, relevanceRatio, items);

  // Overall score combines multiple factors
  let overallScore = focusScore;

  // Additional penalties
  if (totalTokens > TOKEN_LIMITS.warning) {
    overallScore *= 0.7;
  }
  if (relevanceRatio < 60) {
    overallScore *= 0.8;
  }
  if (items.some(item => item.poisoned)) {
    overallScore *= 0.5;
  }

  return {
    totalTokens,
    relevantTokens,
    irrelevantTokens,
    relevanceRatio,
    toolCount,
    optimalToolRange: OPTIMAL_TOOL_RANGE,
    focusScore,
    overallScore: Math.round(overallScore),
    warnings,
  };
}

export function getTokenDistribution(items: ContextItem[]) {
  const distribution = {
    system: 0,
    document: 0,
    tool: 0,
    history: 0,
    agent: 0,
  };

  items.forEach(item => {
    distribution[item.type] += item.tokens;
  });

  return distribution;
}

export function calculateQualityScore(
  relevanceRatio: number,
  focusScore: number,
  totalTokens: number
): number {
  const base = (relevanceRatio + focusScore) / 2;

  // Apply size penalty
  let sizeFactor = 1.0;
  if (totalTokens > 100000) {
    sizeFactor = 0.7;
  } else if (totalTokens > 50000) {
    sizeFactor = 0.85;
  }

  return Math.round(base * sizeFactor);
}

export function estimateResponseQuality(metrics: PerformanceMetrics): string {
  const score = metrics.overallScore;

  if (score >= 80) return 'Excellent - Focused, relevant context';
  if (score >= 60) return 'Good - Some optimization possible';
  if (score >= 40) return 'Fair - Significant distractions present';
  if (score >= 20) return 'Poor - High noise-to-signal ratio';
  return 'Critical - Context severely compromised';
}
