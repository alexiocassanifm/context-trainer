// Core type definitions for Context Training Simulator

export type ContextItemType = 'system' | 'document' | 'tool' | 'history' | 'agent' | 'skill';
export type FailureMode = 'poisoning' | 'distraction' | 'confusion' | 'clash';
export type DocumentSize = 'small' | 'medium' | 'large' | 'custom';
export type IsolationMode = 'shared' | 'dedicated';

export interface ContextItem {
  id: string;
  type: ContextItemType;
  name: string;
  tokens: number;
  relevant?: boolean;
  poisoned?: boolean;
  timestamp?: number;
  description?: string;
  skill?: SkillData; // For items of type 'skill'
}

export interface SkillData {
  tier: 1 | 2 | 3; // Current loading tier
  metadataTokens: number; // Tier 1: ~100 tokens
  instructionsTokens: number; // Tier 2: ~5000 tokens
  resourcesSize: number; // Tier 3: accessed but not loaded
  triggered: boolean; // Whether skill has been activated (moved to Tier 2)
  resourcesAccessed: boolean; // Whether Tier 3 resources have been accessed
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  tokens: number;
  category: 'search' | 'file' | 'database' | 'api' | 'utility' | 'analysis';
  relevant?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  tools: Tool[];
  ragEnabled: boolean;
  isolated: boolean;
  parentId?: string;
  contextItems: ContextItem[];
  status: 'idle' | 'running' | 'completed' | 'error';
  createdAt: number;
}

export interface ScenarioStep {
  id: string;
  title: string;
  description: string;
  instruction: string;
  action?: () => void;
  completed: boolean;
  highlightElements?: string[];
  interactive?: {
    type: 'query-simulation' | 'error-chain-visual' | 'document-add' | 'progressive-disclosure-visual';
    config: QuerySimulationConfig | ErrorChainConfig | ProgressiveDisclosureConfig;
  };
  expectedMetrics?: {
    focusScore?: { min: number; max: number };
    toolCount?: { min: number; max: number };
    totalTokens?: { min: number; max: number };
  };
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // in minutes
  learningObjectives: string[];
  steps: ScenarioStep[];
  failureMode?: FailureMode;
  initialState?: Partial<SimulatorState>;
  availableDocumentIds?: string[]; // Filter documents shown in this scenario
  availableToolIds?: string[]; // Filter tools shown in this scenario
}

export interface PerformanceMetrics {
  totalTokens: number;
  relevantTokens: number;
  irrelevantTokens: number;
  relevanceRatio: number;
  toolCount: number;
  optimalToolRange: [number, number];
  focusScore: number;
  overallScore: number;
  warnings: string[];
}

export interface SimulatorState {
  contextItems: ContextItem[];
  agents: Agent[];
  selectedAgentId: string | null;
  totalTokens: number;
  metrics: PerformanceMetrics;
  activeScenario: Scenario | null;
  currentStep: number;
  isDarkMode: boolean;
  showTutorial: boolean;
  simulatedQueries: SimulatedQuery[];
}

export interface DocumentTemplate {
  id: string;
  name: string;
  size: DocumentSize;
  tokens: number;
  description: string;
  relevant: boolean;
  poisoned?: boolean;
  content?: string;
}

export interface TacticComparison {
  before: {
    tokens: number;
    qualityScore: number;
    description: string;
  };
  after: {
    tokens: number;
    qualityScore: number;
    description: string;
  };
  improvement: number;
  explanation: string;
}

export interface FailureDemonstration {
  id: string;
  mode: FailureMode;
  title: string;
  description: string;
  symptoms: string[];
  demonstration: {
    initialContext: ContextItem[];
    steps: {
      action: string;
      result: string;
      highlightIssue: string;
    }[];
  };
  solution: string;
}

// Utility types
export type TokenThreshold = {
  warning: number;
  critical: number;
  max: number;
};

export const TOKEN_LIMITS: TokenThreshold = {
  warning: 150000,
  critical: 180000,
  max: 200000,
};

export const OPTIMAL_TOOL_RANGE: [number, number] = [5, 30];

export const CONTEXT_DEGRADATION_THRESHOLD = 75000;

// Color mappings for context types
export const CONTEXT_TYPE_COLORS: Record<ContextItemType, string> = {
  system: 'bg-blue-500',
  document: 'bg-green-500',
  tool: 'bg-yellow-500',
  history: 'bg-purple-500',
  agent: 'bg-orange-500',
  skill: 'bg-cyan-500',
};

export const CONTEXT_TYPE_LABELS: Record<ContextItemType, string> = {
  system: 'System Instructions',
  document: 'Documents',
  tool: 'Tool Definitions',
  history: 'Conversation History',
  agent: 'Agent Outputs',
  skill: 'Agent Skills',
};

// Query simulation types
export interface QuerySimulationConfig {
  query: string;
  expectedOutput: string;
  corruptedOutput: string;
  showComparison?: boolean;
  failureMode?: 'poisoning' | 'tool-overload' | 'document-overload'; // How to determine if context is corrupted
  toolThreshold?: number; // For tool-overload mode: show corrupted output if tools > this number
  tokenThreshold?: number; // For document-overload mode: show corrupted output if total tokens > this number
}

export interface ErrorChainConfig {
  nodes: ErrorChainNode[];
  connections: [number, number][]; // [fromIndex, toIndex]
}

export interface ErrorChainNode {
  id: string;
  label: string;
  type: 'document' | 'query' | 'response';
  isPoisoned?: boolean;
  content: string;
}

export interface SimulatedQuery {
  id: string;
  query: string;
  response: string;
  isPoisoned: boolean;
  timestamp: number;
}

export interface ProgressiveDisclosureConfig {
  mode: 'tier-animation' | 'comparison';
  skills: Array<{
    name: string;
    metadataTokens: number;
    instructionsTokens: number;
    resourcesSize: number;
    color: string;
  }>;
  showComparison?: boolean; // Show side-by-side traditional vs skills
  traditionalTokens?: number; // For comparison mode
}

// ============================================================================
// MULTI-AGENT SYSTEM TYPES
// ============================================================================

export interface ExecutionStep {
  id: string;
  timestamp: number; // Relative to execution start (ms)
  action: string; // e.g., "Read(api.md)"
  actionType: 'read' | 'search' | 'grep' | 'fetch' | 'analyze' | 'compute';
  tokensAdded: number;
  currentContextSize: number;
  description: string;
}

export interface AgentExecution {
  id: string;
  agentId: string;
  startTime: number;
  endTime: number;
  timeline: ExecutionStep[];
  peakContextTokens: number;
  outputTokens: number; // Always 2-3k
  outputContent: string;
  outputSummary: string;
  keyFindings: string[];
  duration: number; // ms
  compressionRatio: number; // percentage
}

export interface MultiAgent {
  id: string;
  name: string;
  specialty: string; // 'research' | 'data' | 'security' | 'performance' | 'documentation' | 'quality'
  description: string;
  color: string;

  // System configuration
  systemPrompt: string;
  systemPromptTokens: number;

  // Tools selection (subset of TOOL_LIBRARY)
  selectedToolIds: string[];
  toolsTokens: number; // Sum of all selected tools (~200 per tool)

  // Commands (0 tokens until used)
  commands: string[];

  // Calculated metrics
  initialContextTokens: number; // systemPromptTokens + toolsTokens

  // Execution results (populated after execution)
  execution?: AgentExecution;

  // Metadata
  createdAt: number;
}

export interface OrchestratorExecution {
  id: string;
  systemPromptTokens: number;

  // Inputs from agents
  agentOutputs: Array<{
    agentId: string;
    agentName: string;
    tokens: number;
    content: string;
    summary: string;
  }>;

  totalInputTokens: number; // Sum of all agent outputs + system prompt
  focusScore: number; // High because context is small

  // Final synthesis
  finalOutput: string;
  confidence: number; // 0-1

  // Timing
  startTime: number;
  endTime: number;
  duration: number;
}

export interface MultiAgentExecution {
  id: string;

  // Metadata
  startTime: number;
  endTime: number;
  totalDuration: number;

  // Participating agents
  agentExecutions: AgentExecution[];

  // Orchestrator synthesis
  orchestrator: OrchestratorExecution;

  // Comparison metrics
  singleAgentApproach: {
    totalContextTokens: number;
    toolCount: number;
    focusScore: number;
    warnings: string[];
  };

  multiAgentApproach: {
    agentsUsed: number;
    totalOriginalContext: number; // Sum of all agent peak contexts
    orchestratorInputTokens: number; // Much smaller!
    tokenReductionPercentage: number;
    orchestratorFocusScore: number;
  };

  // The improvement
  improvement: {
    tokenReduction: number; // percentage
    focusScoreGain: number; // percentage
    explanation: string;
  };
}

export interface AgentSystemState {
  multiAgents: MultiAgent[];
  currentExecution: MultiAgentExecution | null;
  selectedAgentId: string | null;
}

// ============================================================================
// PROGRESSIVE EXECUTION TYPES
// ============================================================================

export type ExecutionPhase = 'idle' | 'playing' | 'paused' | 'completed';

export interface TimelineStep {
  id: string;
  agentId: string;
  agentName: string;
  agentColor: string;
  stepType: 'agent-action' | 'orchestrator-action';
  action: string;
  actionType: 'read' | 'search' | 'grep' | 'fetch' | 'analyze' | 'compute';
  tokensAdded: number;
  currentContextSize: number;
  description: string;
  timestamp: number; // Relative to execution start
}

export interface ExecutionProgress {
  phase: ExecutionPhase;
  currentStepIndex: number;
  totalSteps: number;
  visibleSteps: TimelineStep[];
  animationSpeed: number; // ms per step
  precomputedResults: MultiAgentExecution | null;
  intervalId: number | null;
}
