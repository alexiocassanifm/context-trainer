// Agent execution simulation engine

import { generateId } from './utils';
import { getActionsForSpecialty, getSpecialtyById, ACTION_LIBRARY } from './action-library';
import {
  MultiAgent,
  AgentExecution,
  ExecutionStep,
  OrchestratorExecution,
  MultiAgentExecution,
  PerformanceMetrics,
} from './types';
import { calculatePerformanceMetrics } from './context-calculator';

// Simulate the execution of a single agent
export function simulateAgentExecution(agent: MultiAgent): AgentExecution {
  const specialtyInfo = getSpecialtyById(agent.specialty);
  const actionCount = specialtyInfo?.typicalActionCount || 5;

  // Get relevant actions for this specialty
  const actions = getActionsForSpecialty(agent.specialty, actionCount);

  const timeline: ExecutionStep[] = [];
  let currentContext = agent.initialContextTokens;
  const startTime = Date.now();

  // Simulate each action
  actions.forEach((action, index) => {
    const stepTimestamp = (index + 1) * 2000; // Every 2 seconds
    currentContext += action.tokenImpact;

    timeline.push({
      id: generateId(),
      timestamp: stepTimestamp,
      action: action.name,
      actionType: action.type,
      tokensAdded: action.tokenImpact,
      currentContextSize: currentContext,
      description: action.description,
    });
  });

  // Generate condensed output (always 4-5k tokens)
  const outputTokens = 4000 + Math.floor(Math.random() * 1000);
  const compressionRatio = ((currentContext - outputTokens) / currentContext) * 100;

  // Generate realistic output based on specialty
  const output = generateAgentOutput(agent.specialty, agent.name, timeline);

  const duration = actionCount * 2000; // Total time

  return {
    id: generateId(),
    agentId: agent.id,
    startTime,
    endTime: startTime + duration,
    timeline,
    peakContextTokens: currentContext,
    outputTokens,
    outputContent: output.content,
    outputSummary: output.summary,
    keyFindings: output.keyFindings,
    duration,
    compressionRatio,
  };
}

// Generate realistic agent output based on specialty
function generateAgentOutput(
  specialty: string,
  agentName: string,
  timeline: ExecutionStep[]
): { content: string; summary: string; keyFindings: string[] } {
  const outputs: Record<string, any> = {
    research: {
      content: `# Research Analysis by ${agentName}

## Overview
After analyzing ${timeline.length} sources (${timeline.reduce((sum, t) => sum + t.tokensAdded, 0).toLocaleString()} tokens), I've identified key patterns and documentation structures.

## API Endpoints Discovered
- **Authentication**: POST /api/auth/login, POST /api/auth/refresh
- **Data Access**: GET /api/data/{id}, POST /api/data
- **User Management**: GET /api/users, PUT /api/users/{id}

## Architecture Patterns
The system follows a microservices architecture with:
1. API Gateway handling routing
2. Separate authentication service
3. Data layer with PostgreSQL

## Documentation Quality
- API docs are comprehensive (12,000 tokens)
- Some endpoints lack error response examples
- Authentication flow is well-documented

## Recommendations
1. Add missing error response schemas
2. Include rate limiting documentation
3. Expand webhook documentation`,
      summary: 'Analyzed technical documentation, discovered 12 API endpoints, identified microservices architecture',
      keyFindings: [
        'Microservices architecture with API Gateway',
        '12 primary API endpoints identified',
        'OAuth2 authentication pattern',
        'PostgreSQL data layer',
      ],
    },
    data: {
      content: `# Data Analysis Report by ${agentName}

## Database Schema Analysis
Analyzed ${timeline.length} data sources totaling ${timeline.reduce((sum, t) => sum + t.tokensAdded, 0).toLocaleString()} tokens.

## Schema Overview
- **Tables**: 15 main tables, 8 junction tables
- **Relationships**: 23 foreign key constraints
- **Indexes**: 47 indexes identified

## Performance Bottlenecks
1. **user_queries table**: Missing index on created_at column
   - Current: Full table scan for date queries
   - Impact: ~2000ms query time
   - Fix: Add index on (user_id, created_at)

2. **sessions table**: No compound index
   - Recommendation: Create index on (user_id, expires_at)

## Data Quality
- **Completeness**: 98.5% (good)
- **Duplicates**: Found 127 potential duplicate user records
- **Orphaned Records**: 45 records with invalid foreign keys

## Optimization Recommendations
1. Create recommended indexes (estimated 75% performance gain)
2. Clean up duplicate records
3. Add foreign key constraints enforcement`,
      summary: 'Identified 2 major performance bottlenecks, analyzed 15 database tables, found data quality issues',
      keyFindings: [
        'Missing index on user_queries.created_at',
        '127 duplicate user records',
        '45 orphaned records',
        '98.5% data completeness',
      ],
    },
    security: {
      content: `# Security Audit by ${agentName}

## Executive Summary
Conducted security analysis across ${timeline.length} areas (${timeline.reduce((sum, t) => sum + t.tokensAdded, 0).toLocaleString()} tokens analyzed).

## Critical Vulnerabilities (3)
### 🔴 HIGH: SQL Injection Risk
- **Location**: /api/search endpoint
- **Issue**: Unsanitized user input in query
- **Risk**: Database compromise
- **Fix**: Use parameterized queries

### 🔴 HIGH: Authentication Bypass
- **Location**: /api/admin endpoints
- **Issue**: Missing role validation
- **Risk**: Privilege escalation
- **Fix**: Implement role-based access control

### 🟡 MEDIUM: Exposed API Keys
- **Location**: Frontend configuration
- **Issue**: API keys in client-side code
- **Risk**: Key theft and abuse
- **Fix**: Move to server-side environment variables

## Authentication Analysis
- **Method**: JWT with 24h expiration
- **Issue**: No refresh token rotation
- **Recommendation**: Implement refresh token rotation

## Data Exposure
- PII fields not encrypted at rest
- Logging contains user emails
- Session tokens in URL parameters

## Remediation Priorities
1. Fix SQL injection (CRITICAL - 1 day)
2. Implement RBAC (HIGH - 3 days)
3. Rotate exposed API keys (HIGH - 1 day)`,
      summary: '3 critical vulnerabilities found, SQL injection risk in search, authentication bypass in admin',
      keyFindings: [
        'SQL injection in /api/search',
        'Authentication bypass in /api/admin',
        'Exposed API keys in frontend',
        'No refresh token rotation',
      ],
    },
    performance: {
      content: `# Performance Analysis by ${agentName}

## Analysis Scope
Examined ${timeline.length} performance metrics (${timeline.reduce((sum, t) => sum + t.tokensAdded, 0).toLocaleString()} tokens of data).

## Current Performance Metrics
- **Average Response Time**: 850ms (target: <200ms)
- **95th Percentile**: 2.1s
- **Error Rate**: 0.8%
- **Throughput**: 45 req/s (target: 100 req/s)

## Bottlenecks Identified

### 1. Database Queries (60% of latency)
- N+1 query problem in user dashboard
- Missing indexes on frequently queried fields
- **Impact**: 510ms average query time
- **Fix**: Add eager loading, create indexes

### 2. External API Calls (25% of latency)
- Synchronous calls blocking request thread
- No caching of external data
- **Impact**: 210ms per request
- **Fix**: Implement async processing + caching

### 3. Large Payload Sizes (15% of latency)
- JSON responses not compressed
- Sending unnecessary fields
- **Impact**: 130ms transfer time
- **Fix**: Enable gzip, implement field selection

## Optimization Recommendations
1. **Immediate** (1-2 days):
   - Enable gzip compression (-40% payload)
   - Add database indexes (-300ms query time)

2. **Short-term** (1 week):
   - Implement Redis caching (-150ms)
   - Fix N+1 queries (-200ms)

3. **Long-term** (2-4 weeks):
   - Move to async job processing
   - Implement CDN for static assets

## Expected Results
- Response time: 850ms → 180ms (-79%)
- Throughput: 45 → 110 req/s (+144%)`,
      summary: 'Found 3 major bottlenecks, current 850ms response time can be reduced to 180ms',
      keyFindings: [
        'N+1 query problem causing 510ms latency',
        'No caching of external API calls',
        'Uncompressed responses',
        'Can achieve 79% performance improvement',
      ],
    },
    documentation: {
      content: `# Documentation Review by ${agentName}

## Coverage Analysis
Reviewed ${timeline.length} documentation sources (${timeline.reduce((sum, t) => sum + t.tokensAdded, 0).toLocaleString()} tokens).

## Documentation Inventory
- **API Documentation**: Complete (12,000 tokens)
- **User Guides**: Partial (60% coverage)
- **Architecture Docs**: Good (8,500 tokens)
- **Deployment Guides**: Missing
- **Troubleshooting**: Minimal

## Quality Assessment

### Strengths
- API documentation is comprehensive
- Code examples are clear and tested
- Architecture diagrams are up-to-date

### Gaps
1. **Missing Content**:
   - Deployment procedures
   - Disaster recovery plans
   - Performance tuning guides

2. **Outdated Content**:
   - Authentication guide (v2.0, current is v3.0)
   - Database migration docs

3. **Accessibility Issues**:
   - No search functionality
   - Poor mobile responsiveness
   - Missing table of contents

## Recommendations
1. **Priority 1**: Create deployment guide
2. **Priority 2**: Update authentication docs
3. **Priority 3**: Add search functionality

## Estimated Effort
- Total: 40 hours
- Week 1: Deployment guide (16h)
- Week 2: Update existing docs (12h)
- Week 3: Improve accessibility (12h)`,
      summary: '60% documentation coverage, missing deployment guides, authentication docs outdated',
      keyFindings: [
        'Missing deployment procedures',
        'Authentication guide is 1 version behind',
        'No search functionality',
        '40 hours needed to complete gaps',
      ],
    },
    quality: {
      content: `# Quality Assurance Report by ${agentName}

## Testing Coverage Analysis
Analyzed ${timeline.length} quality metrics (${timeline.reduce((sum, t) => sum + t.tokensAdded, 0).toLocaleString()} tokens).

## Test Coverage
- **Unit Tests**: 78% (target: 80%)
- **Integration Tests**: 45% (target: 70%)
- **E2E Tests**: 30% (target: 50%)
- **Overall**: 62% (target: 75%)

## Coverage Gaps

### Critical Paths Not Tested
1. **Authentication Flow**: Only 40% covered
   - Missing: Password reset, 2FA, session timeout
2. **Payment Processing**: 55% covered
   - Missing: Refunds, failed payments
3. **Data Export**: Not tested at all

## Code Quality Issues

### High Priority
- 23 functions exceed complexity threshold (>15)
- 156 code smells detected
- 12 security hotspots

### Technical Debt
- Estimated: 45 developer days
- Critical: 8 days
- High: 15 days
- Medium: 22 days

## Test Reliability
- **Flaky Tests**: 12 (5% of suite)
- **Average Test Duration**: 12m 34s
- **Failed Test Recovery**: Manual

## Recommendations
1. Add integration tests for critical paths (+25% coverage)
2. Refactor complex functions (reduce by 50%)
3. Investigate and fix flaky tests
4. Implement automated test recovery

## Quality Score: 72/100
**Verdict**: Acceptable but needs improvement`,
      summary: '62% test coverage (target: 75%), 23 overly complex functions, 12 flaky tests',
      keyFindings: [
        '62% overall test coverage',
        'Data export has 0% coverage',
        '23 functions too complex',
        '45 days of technical debt',
      ],
    },
  };

  return outputs[specialty] || outputs.research;
}

// Simulate the orchestrator synthesis
export function simulateOrchestrator(
  agentExecutions: AgentExecution[],
  agents: MultiAgent[]
): OrchestratorExecution {
  const orchestratorPromptTokens = 400;

  const agentOutputs = agentExecutions.map((execution) => {
    const agent = agents.find((a) => a.id === execution.agentId)!;
    return {
      agentId: execution.agentId,
      agentName: agent.name,
      tokens: execution.outputTokens,
      content: execution.outputContent,
      summary: execution.outputSummary,
    };
  });

  const totalInputTokens =
    orchestratorPromptTokens + agentOutputs.reduce((sum, output) => sum + output.tokens, 0);

  // Orchestrator has high focus score because context is small
  const focusScore = calculateOrchestratorFocusScore(totalInputTokens);

  // Generate final synthesis
  const finalOutput = synthesizeAgentOutputs(agentOutputs);

  const startTime = Date.now();
  const duration = 3000; // 3 seconds to synthesize

  return {
    id: generateId(),
    systemPromptTokens: orchestratorPromptTokens,
    agentOutputs,
    totalInputTokens,
    focusScore,
    finalOutput,
    confidence: 0.92,
    startTime,
    endTime: startTime + duration,
    duration,
  };
}

// Calculate orchestrator focus score (high because context is small)
function calculateOrchestratorFocusScore(totalTokens: number): number {
  if (totalTokens < 5000) return 98;
  if (totalTokens < 10000) return 95;
  if (totalTokens < 15000) return 92;
  if (totalTokens < 20000) return 88;
  return 85;
}

// Synthesize outputs from multiple agents
function synthesizeAgentOutputs(
  agentOutputs: Array<{ agentName: string; summary: string; content: string }>
): string {
  const summaries = agentOutputs.map((output) => `- **${output.agentName}**: ${output.summary}`).join('\n');

  return `# Multi-Agent Analysis - Comprehensive Report

## Executive Summary

This report synthesizes findings from ${agentOutputs.length} specialized agents, each focusing on a specific domain. The agents processed their respective contexts independently and provided condensed summaries.

## Agent Summaries

${summaries}

## Integrated Insights

The multi-agent analysis reveals several cross-cutting concerns:

1. **Performance & Data**: Database indexing issues identified by the Data Analyst directly contribute to the performance bottlenecks found by the Performance Analyst. Implementing recommended indexes could reduce query latency by 60%.

2. **Security & Quality**: The Security Auditor found critical vulnerabilities that are not covered by current test suites (as noted by Quality Analyst). Immediate action needed.

3. **Documentation & Research**: The Research Specialist identified undocumented API endpoints, which aligns with the Documentation Analyst's finding of 40% coverage gaps.

## Priority Actions

### Immediate (1-3 days)
1. Fix SQL injection vulnerability (Security)
2. Add database indexes on user_queries table (Data/Performance)
3. Enable gzip compression (Performance)

### Short-term (1-2 weeks)
4. Increase test coverage for authentication flow (Quality)
5. Update outdated authentication documentation (Documentation)
6. Implement Redis caching (Performance)

### Long-term (3-4 weeks)
7. Complete deployment guide (Documentation)
8. Refactor complex functions (Quality)
9. Implement async job processing (Performance)

## Confidence & Validation

This synthesis is based on ${agentOutputs.reduce((sum, o) => sum + o.content.length, 0).toLocaleString()} characters of detailed analysis. Each agent worked with focused context, ensuring high-quality insights without the cognitive overload that would affect a single general-purpose agent.

**Confidence Score**: 92%

---

*Generated by Multi-Agent System | Context Compression: ~96% | Total Agent Processing: ${agentOutputs.length} specialists*`;
}

// Create a Master Orchestrator for single-agent mode
function createMasterOrchestrator(customAgent: MultiAgent): MultiAgent {
  return {
    id: 'orchestrator-master',
    name: 'Master Orchestrator',
    specialty: 'orchestration',
    description: 'Coordinates specialist agents and synthesizes results',
    color: '#8B5CF6', // purple
    systemPrompt: `You are a Master Orchestrator. You coordinate specialist agents and synthesize their results into comprehensive analysis.`,
    systemPromptTokens: 400,
    selectedToolIds: [], // No tools needed - just invokes agents
    toolsTokens: 0,
    commands: [`invoke_agent("${customAgent.name}")`],
    initialContextTokens: 400,
    createdAt: Date.now(),
  };
}

// Execute the full multi-agent system
export function executeMultiAgentSystem(
  agents: MultiAgent[],
  contextItems: any[] // Current simulator context
): MultiAgentExecution {
  const startTime = Date.now();

  // If only one agent, create a master orchestrator that invokes it
  let executingAgents = agents;
  if (agents.length === 1) {
    const masterOrchestrator = createMasterOrchestrator(agents[0]);
    executingAgents = [masterOrchestrator, ...agents];
  }

  // Execute each agent
  const agentExecutions = executingAgents.map((agent) => simulateAgentExecution(agent));

  // Run orchestrator
  const orchestrator = simulateOrchestrator(agentExecutions, executingAgents);

  const endTime = Date.now();
  const totalDuration = endTime - startTime;

  // Calculate single-agent approach metrics (for comparison)
  const totalToolsCount = agents.reduce((sum, agent) => sum + agent.selectedToolIds.length, 0);
  const allToolIds = [...new Set(agents.flatMap((a) => a.selectedToolIds))];

  // Single agent would need ALL tools
  const singleAgentToolTokens = allToolIds.length * 200; // Average tool size
  const singleAgentPrompt = 500;
  const singleAgentInitial = singleAgentToolTokens + singleAgentPrompt;

  // Single agent would accumulate ALL actions from all agents
  // Use only original agents (not Master Orchestrator) for fair comparison
  const singleAgentPeakContext =
    singleAgentInitial +
    agents.reduce((sum, agent) => {
      const exec = agentExecutions.find(e => e.agentId === agent.id);
      if (!exec) return sum;
      return sum + exec.peakContextTokens - agent.initialContextTokens;
    }, 0);

  const singleAgentMetrics: PerformanceMetrics = calculatePerformanceMetrics(contextItems);
  const singleAgentFocusScore = Math.max(10, 100 - Math.floor(singleAgentPeakContext / 2000)); // Simplified

  // Multi-agent approach metrics
  const totalOriginalContext = agentExecutions.reduce((sum, exec) => sum + exec.peakContextTokens, 0);

  const tokenReductionPercentage =
    ((totalOriginalContext - orchestrator.totalInputTokens) / totalOriginalContext) * 100;

  const focusScoreGain = ((orchestrator.focusScore - singleAgentFocusScore) / singleAgentFocusScore) * 100;

  return {
    id: generateId(),
    startTime,
    endTime,
    totalDuration,
    agentExecutions,
    orchestrator,
    singleAgentApproach: {
      totalContextTokens: singleAgentPeakContext,
      toolCount: allToolIds.length,
      focusScore: singleAgentFocusScore,
      warnings: [
        `Context overload: ${singleAgentPeakContext.toLocaleString()} tokens`,
        `Tool confusion: ${allToolIds.length} tools loaded`,
        'High risk of missing critical details',
        'Low confidence in synthesis quality',
      ],
    },
    multiAgentApproach: {
      agentsUsed: agents.length,
      totalOriginalContext,
      orchestratorInputTokens: orchestrator.totalInputTokens,
      tokenReductionPercentage,
      orchestratorFocusScore: orchestrator.focusScore,
    },
    improvement: {
      tokenReduction: tokenReductionPercentage,
      focusScoreGain,
      explanation: `By using ${agents.length} specialized agents, we processed ${totalOriginalContext.toLocaleString()} tokens total, but the orchestrator only needed ${orchestrator.totalInputTokens.toLocaleString()} tokens (${tokenReductionPercentage.toFixed(1)}% reduction). This kept focus score high (${orchestrator.focusScore}/100 vs ${singleAgentFocusScore}/100), resulting in ${focusScoreGain.toFixed(0)}% better performance.`,
    },
  };
}
