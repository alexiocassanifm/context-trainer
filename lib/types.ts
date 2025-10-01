// Core type definitions for Context Training Simulator

export type ContextItemType = 'system' | 'document' | 'tool' | 'history' | 'agent';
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
    type: 'query-simulation' | 'error-chain-visual' | 'document-add';
    config: QuerySimulationConfig | ErrorChainConfig;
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

export const OPTIMAL_TOOL_RANGE: [number, number] = [5, 15];

export const CONTEXT_DEGRADATION_THRESHOLD = 32000;

// Color mappings for context types
export const CONTEXT_TYPE_COLORS: Record<ContextItemType, string> = {
  system: 'bg-blue-500',
  document: 'bg-green-500',
  tool: 'bg-yellow-500',
  history: 'bg-purple-500',
  agent: 'bg-orange-500',
};

export const CONTEXT_TYPE_LABELS: Record<ContextItemType, string> = {
  system: 'System Instructions',
  document: 'Documents',
  tool: 'Tool Definitions',
  history: 'Conversation History',
  agent: 'Agent Outputs',
};

// Query simulation types
export interface QuerySimulationConfig {
  query: string;
  expectedOutput: string;
  corruptedOutput: string;
  showComparison?: boolean;
  failureMode?: 'poisoning' | 'tool-overload'; // How to determine if context is corrupted
  toolThreshold?: number; // For tool-overload mode: show corrupted output if tools > this number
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
