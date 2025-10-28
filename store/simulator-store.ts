import { create } from 'zustand';
import {
  SimulatorState,
  ContextItem,
  Agent,
  Tool,
  Scenario,
  SimulatedQuery,
  MultiAgent,
  MultiAgentExecution,
  ExecutionProgress,
  TimelineStep,
} from '@/lib/types';
import { calculatePerformanceMetrics } from '@/lib/context-calculator';
import { createAgent, createDocument } from '@/lib/simulator-engine';
import { generateId } from '@/lib/utils';
import { executeMultiAgentSystem } from '@/lib/agent-simulator';

interface SimulatorStore extends SimulatorState {
  // Context management
  addContextItem: (item: ContextItem) => void;
  removeContextItem: (id: string) => void;
  updateContextItem: (id: string, updates: Partial<ContextItem>) => void;
  clearContext: () => void;

  // Skill management
  triggerSkill: (skillId: string) => void;
  accessSkillResources: (skillId: string) => void;

  // Agent management (legacy - keeping for compatibility)
  addAgent: (agent: Agent) => void;
  removeAgent: (id: string) => void;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  selectAgent: (id: string | null) => void;
  addToolsToAgent: (agentId: string, tools: Tool[]) => void;
  removeToolFromAgent: (agentId: string, toolId: string) => void;

  // Multi-Agent System management
  multiAgents: MultiAgent[];
  currentExecution: MultiAgentExecution | null;
  selectedMultiAgentId: string | null;
  executionProgress: ExecutionProgress;
  createMultiAgent: (agent: Omit<MultiAgent, 'id' | 'createdAt'>) => void;
  updateMultiAgent: (id: string, updates: Partial<MultiAgent>) => void;
  deleteMultiAgent: (id: string) => void;
  selectMultiAgent: (id: string | null) => void;
  executeMultiAgents: () => void;
  clearExecution: () => void;

  // Progressive Execution Controls
  startProgressiveExecution: () => void;
  playExecution: () => void;
  pauseExecution: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  setSpeed: (ms: number) => void;
  resetExecution: () => void;

  // Scenario management
  loadScenario: (scenario: Scenario) => void;
  completeStep: (stepId: string) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetScenario: () => void;
  clearScenario: () => void;

  // Query simulation
  simulatedQueries: SimulatedQuery[];
  addSimulatedQuery: (query: SimulatedQuery) => void;
  clearSimulatedQueries: () => void;

  // UI state
  toggleDarkMode: () => void;
  toggleTutorial: () => void;

  // Utility
  recalculateMetrics: () => void;
  reset: () => void;
}

const initialMetrics = {
  totalTokens: 0,
  relevantTokens: 0,
  irrelevantTokens: 0,
  relevanceRatio: 100,
  toolCount: 0,
  optimalToolRange: [5, 15] as [number, number],
  focusScore: 100,
  overallScore: 100,
  warnings: [],
};

const initialState: SimulatorState = {
  contextItems: [],
  agents: [],
  selectedAgentId: null,
  totalTokens: 0,
  metrics: initialMetrics,
  activeScenario: null,
  currentStep: 0,
  isDarkMode: true,
  showTutorial: false,
  simulatedQueries: [],
};

// Initial execution progress state
const initialExecutionProgress: ExecutionProgress = {
  phase: 'idle',
  currentStepIndex: 0,
  totalSteps: 0,
  visibleSteps: [],
  animationSpeed: 500,
  precomputedResults: null,
  intervalId: null,
};

// Extended initial state for multi-agent system
const extendedInitialState = {
  ...initialState,
  multiAgents: [] as MultiAgent[],
  currentExecution: null as MultiAgentExecution | null,
  selectedMultiAgentId: null as string | null,
  executionProgress: initialExecutionProgress,
};

export const useSimulatorStore = create<SimulatorStore>((set, get) => ({
  ...extendedInitialState,

  // Context management
  addContextItem: (item) => {
    set((state) => {
      const contextItems = [...state.contextItems, item];
      const metrics = calculatePerformanceMetrics(contextItems);
      const totalTokens = metrics.totalTokens;

      return {
        contextItems,
        metrics,
        totalTokens,
      };
    });
  },

  removeContextItem: (id) => {
    set((state) => {
      const contextItems = state.contextItems.filter((item) => item.id !== id);
      const metrics = calculatePerformanceMetrics(contextItems);
      const totalTokens = metrics.totalTokens;

      return {
        contextItems,
        metrics,
        totalTokens,
      };
    });
  },

  updateContextItem: (id, updates) => {
    set((state) => {
      const contextItems = state.contextItems.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      );
      const metrics = calculatePerformanceMetrics(contextItems);
      const totalTokens = metrics.totalTokens;

      return {
        contextItems,
        metrics,
        totalTokens,
      };
    });
  },

  clearContext: () => {
    set({
      contextItems: [],
      metrics: initialMetrics,
      totalTokens: 0,
    });
  },

  // Skill management
  triggerSkill: (skillId) => {
    set((state) => {
      const contextItems = state.contextItems.map((item) => {
        if (item.id === skillId && item.type === 'skill' && item.skill) {
          // Advance from Tier 1 to Tier 2
          if (item.skill.tier === 1) {
            return {
              ...item,
              tokens: item.skill.metadataTokens + item.skill.instructionsTokens,
              skill: {
                ...item.skill,
                tier: 2 as const,
                triggered: true,
              },
            };
          }
        }
        return item;
      });

      const metrics = calculatePerformanceMetrics(contextItems);
      const totalTokens = metrics.totalTokens;

      return {
        contextItems,
        metrics,
        totalTokens,
      };
    });
  },

  accessSkillResources: (skillId) => {
    set((state) => {
      const contextItems = state.contextItems.map((item) => {
        if (item.id === skillId && item.type === 'skill' && item.skill) {
          // Advance from Tier 2 to Tier 3 (resources accessed but not loaded)
          if (item.skill.tier === 2) {
            return {
              ...item,
              // Note: token count does NOT change - resources are accessed via filesystem
              skill: {
                ...item.skill,
                tier: 3 as const,
                resourcesAccessed: true,
              },
            };
          }
        }
        return item;
      });

      // Metrics don't change because no additional tokens are loaded
      const metrics = calculatePerformanceMetrics(contextItems);
      const totalTokens = metrics.totalTokens;

      return {
        contextItems,
        metrics,
        totalTokens,
      };
    });
  },

  // Agent management
  addAgent: (agent) => {
    set((state) => ({
      agents: [...state.agents, agent],
      selectedAgentId: agent.id,
    }));
  },

  removeAgent: (id) => {
    set((state) => {
      const agents = state.agents.filter((agent) => agent.id !== id);
      const selectedAgentId =
        state.selectedAgentId === id ? null : state.selectedAgentId;

      return {
        agents,
        selectedAgentId,
      };
    });
  },

  updateAgent: (id, updates) => {
    set((state) => ({
      agents: state.agents.map((agent) =>
        agent.id === id ? { ...agent, ...updates } : agent
      ),
    }));
  },

  selectAgent: (id) => {
    set({ selectedAgentId: id });
  },

  addToolsToAgent: (agentId, tools) => {
    set((state) => {
      const agents = state.agents.map((agent) => {
        if (agent.id !== agentId) return agent;

        // Create tool context items
        const toolItems: ContextItem[] = tools.map((tool) => ({
          id: tool.id,
          type: 'tool',
          name: tool.name,
          tokens: tool.tokens,
          relevant: tool.relevant,
          description: tool.description,
        }));

        return {
          ...agent,
          tools: [...agent.tools, ...tools],
          contextItems: [...agent.contextItems, ...toolItems],
        };
      });

      // Recalculate metrics
      const allContextItems = agents.flatMap((a) => a.contextItems);
      const metrics = calculatePerformanceMetrics([
        ...state.contextItems,
        ...allContextItems,
      ]);

      return {
        agents,
        metrics,
        totalTokens: metrics.totalTokens,
      };
    });
  },

  removeToolFromAgent: (agentId, toolId) => {
    set((state) => ({
      agents: state.agents.map((agent) => {
        if (agent.id !== agentId) return agent;

        return {
          ...agent,
          tools: agent.tools.filter((tool) => tool.id !== toolId),
          contextItems: agent.contextItems.filter((item) => item.id !== toolId),
        };
      }),
    }));
    get().recalculateMetrics();
  },

  // Scenario management
  loadScenario: (scenario) => {
    // Reset current state
    get().reset();

    // Apply initial state if provided
    if (scenario.initialState) {
      set({
        ...scenario.initialState,
        activeScenario: scenario,
        currentStep: 0,
      });
    } else {
      set({
        activeScenario: scenario,
        currentStep: 0,
      });
    }
  },

  completeStep: (stepId) => {
    set((state) => {
      if (!state.activeScenario) return state;

      const activeScenario = {
        ...state.activeScenario,
        steps: state.activeScenario.steps.map((step) =>
          step.id === stepId ? { ...step, completed: true } : step
        ),
      };

      return { activeScenario };
    });
  },

  nextStep: () => {
    set((state) => {
      if (!state.activeScenario) return state;
      const maxStep = state.activeScenario.steps.length - 1;
      const currentStep = Math.min(state.currentStep + 1, maxStep);
      return { currentStep };
    });
  },

  previousStep: () => {
    set((state) => {
      const currentStep = Math.max(state.currentStep - 1, 0);
      return { currentStep };
    });
  },

  resetScenario: () => {
    set((state) => {
      if (!state.activeScenario) return state;

      const activeScenario = {
        ...state.activeScenario,
        steps: state.activeScenario.steps.map((step) => ({
          ...step,
          completed: false,
        })),
      };

      return {
        ...initialState,
        isDarkMode: state.isDarkMode,
        activeScenario,
        currentStep: 0,
      };
    });
  },

  clearScenario: () => {
    set({
      activeScenario: null,
      currentStep: 0,
    });
  },

  // Query simulation
  addSimulatedQuery: (query) => {
    set((state) => ({
      simulatedQueries: [...state.simulatedQueries, query],
    }));
  },

  clearSimulatedQueries: () => {
    set({ simulatedQueries: [] });
  },

  // UI state
  toggleDarkMode: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }));
  },

  toggleTutorial: () => {
    set((state) => ({ showTutorial: !state.showTutorial }));
  },

  // Multi-Agent System management
  createMultiAgent: (agentData) => {
    const newAgent: MultiAgent = {
      ...agentData,
      id: generateId(),
      createdAt: Date.now(),
    };

    set((state) => ({
      multiAgents: [...state.multiAgents, newAgent],
      selectedMultiAgentId: newAgent.id,
    }));
  },

  updateMultiAgent: (id, updates) => {
    set((state) => ({
      multiAgents: state.multiAgents.map((agent) =>
        agent.id === id ? { ...agent, ...updates } : agent
      ),
    }));
  },

  deleteMultiAgent: (id) => {
    set((state) => {
      const multiAgents = state.multiAgents.filter((agent) => agent.id !== id);
      const selectedMultiAgentId =
        state.selectedMultiAgentId === id ? null : state.selectedMultiAgentId;

      return {
        multiAgents,
        selectedMultiAgentId,
      };
    });
  },

  selectMultiAgent: (id) => {
    set({ selectedMultiAgentId: id });
  },

  executeMultiAgents: () => {
    const state = get();

    if (state.multiAgents.length < 1) {
      console.warn('Need at least 1 agent to execute multi-agent system');
      return;
    }

    // Use progressive execution system
    get().startProgressiveExecution();
  },

  clearExecution: () => {
    const state = get();
    // Clear interval if running
    if (state.executionProgress.intervalId !== null) {
      clearInterval(state.executionProgress.intervalId);
    }

    set({
      currentExecution: null,
      multiAgents: get().multiAgents.map((agent) => ({
        ...agent,
        execution: undefined,
      })),
      executionProgress: initialExecutionProgress,
    });
  },

  // Progressive Execution Controls
  startProgressiveExecution: () => {
    const state = get();

    // Pre-compute execution results
    const execution = executeMultiAgentSystem(state.multiAgents, state.contextItems);

    // Flatten timeline into linear steps
    const flatTimeline: TimelineStep[] = [];

    // Add agent execution steps
    execution.agentExecutions.forEach((agentExec) => {
      const agent = state.multiAgents.find((a) => a.id === agentExec.agentId);
      if (!agent) return;

      agentExec.timeline.forEach((step) => {
        flatTimeline.push({
          id: step.id,
          agentId: agent.id,
          agentName: agent.name,
          agentColor: agent.color,
          stepType: 'agent-action',
          action: step.action,
          actionType: step.actionType,
          tokensAdded: step.tokensAdded,
          currentContextSize: step.currentContextSize,
          description: step.description,
          timestamp: step.timestamp,
        });
      });
    });

    // Add orchestrator steps
    const orchestratorSteps: TimelineStep[] = [
      {
        id: generateId(),
        agentId: 'orchestrator',
        agentName: 'Orchestrator',
        agentColor: '#8B5CF6',
        stepType: 'orchestrator-action',
        action: 'Receive agent outputs',
        actionType: 'analyze',
        tokensAdded: 0,
        currentContextSize: execution.orchestrator.totalInputTokens,
        description: `Receiving ${execution.orchestrator.agentOutputs.length} condensed outputs from specialists`,
        timestamp: flatTimeline[flatTimeline.length - 1]?.timestamp + 2000 || 0,
      },
      {
        id: generateId(),
        agentId: 'orchestrator',
        agentName: 'Orchestrator',
        agentColor: '#8B5CF6',
        stepType: 'orchestrator-action',
        action: 'Synthesize final report',
        actionType: 'compute',
        tokensAdded: 0,
        currentContextSize: execution.orchestrator.totalInputTokens,
        description: 'Combining insights into comprehensive analysis',
        timestamp: flatTimeline[flatTimeline.length - 1]?.timestamp + 4000 || 2000,
      },
    ];

    flatTimeline.push(...orchestratorSteps);

    // Update state with precomputed results
    set({
      currentExecution: execution,
      executionProgress: {
        phase: 'paused',
        currentStepIndex: 0,
        totalSteps: flatTimeline.length,
        visibleSteps: [],
        animationSpeed: state.executionProgress.animationSpeed,
        precomputedResults: execution,
        intervalId: null,
      },
      multiAgents: state.multiAgents.map((agent) => {
        const agentExecution = execution.agentExecutions.find(
          (exec) => exec.agentId === agent.id
        );
        return agentExecution ? { ...agent, execution: agentExecution } : agent;
      }),
    });
  },

  playExecution: () => {
    const state = get();
    if (state.executionProgress.phase === 'completed') return;

    // Clear existing interval if any
    if (state.executionProgress.intervalId !== null) {
      clearInterval(state.executionProgress.intervalId);
    }

    // Start interval
    const intervalId = window.setInterval(() => {
      get().stepForward();
    }, state.executionProgress.animationSpeed);

    set({
      executionProgress: {
        ...state.executionProgress,
        phase: 'playing',
        intervalId,
      },
    });
  },

  pauseExecution: () => {
    const state = get();

    if (state.executionProgress.intervalId !== null) {
      clearInterval(state.executionProgress.intervalId);
    }

    set({
      executionProgress: {
        ...state.executionProgress,
        phase: 'paused',
        intervalId: null,
      },
    });
  },

  stepForward: () => {
    const state = get();
    const { precomputedResults, currentStepIndex, totalSteps } = state.executionProgress;

    if (!precomputedResults) return;
    if (currentStepIndex >= totalSteps) {
      // Execution complete
      get().pauseExecution();
      set({
        executionProgress: {
          ...state.executionProgress,
          phase: 'completed',
        },
      });
      return;
    }

    // Get all timeline steps
    const flatTimeline: TimelineStep[] = [];

    precomputedResults.agentExecutions.forEach((agentExec) => {
      const agent = state.multiAgents.find((a) => a.id === agentExec.agentId);
      if (!agent) return;

      agentExec.timeline.forEach((step) => {
        flatTimeline.push({
          id: step.id,
          agentId: agent.id,
          agentName: agent.name,
          agentColor: agent.color,
          stepType: 'agent-action',
          action: step.action,
          actionType: step.actionType,
          tokensAdded: step.tokensAdded,
          currentContextSize: step.currentContextSize,
          description: step.description,
          timestamp: step.timestamp,
        });
      });
    });

    // Add orchestrator steps
    const lastTimestamp = flatTimeline[flatTimeline.length - 1]?.timestamp || 0;
    flatTimeline.push(
      {
        id: generateId(),
        agentId: 'orchestrator',
        agentName: 'Orchestrator',
        agentColor: '#8B5CF6',
        stepType: 'orchestrator-action',
        action: 'Receive agent outputs',
        actionType: 'analyze',
        tokensAdded: 0,
        currentContextSize: precomputedResults.orchestrator.totalInputTokens,
        description: `Receiving ${precomputedResults.orchestrator.agentOutputs.length} condensed outputs`,
        timestamp: lastTimestamp + 2000,
      },
      {
        id: generateId(),
        agentId: 'orchestrator',
        agentName: 'Orchestrator',
        agentColor: '#8B5CF6',
        stepType: 'orchestrator-action',
        action: 'Synthesize final report',
        actionType: 'compute',
        tokensAdded: 0,
        currentContextSize: precomputedResults.orchestrator.totalInputTokens,
        description: 'Combining insights into comprehensive analysis',
        timestamp: lastTimestamp + 4000,
      }
    );

    // Reveal next step
    const newVisibleSteps = flatTimeline.slice(0, currentStepIndex + 1);

    set({
      executionProgress: {
        ...state.executionProgress,
        currentStepIndex: currentStepIndex + 1,
        visibleSteps: newVisibleSteps,
      },
    });
  },

  stepBackward: () => {
    const state = get();
    const { currentStepIndex } = state.executionProgress;

    if (currentStepIndex <= 0) return;

    // Get all timeline steps
    const flatTimeline: TimelineStep[] = [];

    if (!state.executionProgress.precomputedResults) return;

    state.executionProgress.precomputedResults.agentExecutions.forEach((agentExec) => {
      const agent = state.multiAgents.find((a) => a.id === agentExec.agentId);
      if (!agent) return;

      agentExec.timeline.forEach((step) => {
        flatTimeline.push({
          id: step.id,
          agentId: agent.id,
          agentName: agent.name,
          agentColor: agent.color,
          stepType: 'agent-action',
          action: step.action,
          actionType: step.actionType,
          tokensAdded: step.tokensAdded,
          currentContextSize: step.currentContextSize,
          description: step.description,
          timestamp: step.timestamp,
        });
      });
    });

    // Hide last visible step
    const newVisibleSteps = flatTimeline.slice(0, currentStepIndex - 1);

    set({
      executionProgress: {
        ...state.executionProgress,
        currentStepIndex: currentStepIndex - 1,
        visibleSteps: newVisibleSteps,
        phase: 'paused',
      },
    });
  },

  setSpeed: (ms: number) => {
    const state = get();
    const wasPlaying = state.executionProgress.phase === 'playing';

    // If playing, pause and restart with new speed
    if (wasPlaying) {
      get().pauseExecution();
    }

    set({
      executionProgress: {
        ...state.executionProgress,
        animationSpeed: ms,
      },
    });

    if (wasPlaying) {
      get().playExecution();
    }
  },

  resetExecution: () => {
    const state = get();

    if (state.executionProgress.intervalId !== null) {
      clearInterval(state.executionProgress.intervalId);
    }

    set({
      executionProgress: initialExecutionProgress,
      currentExecution: null,
    });
  },

  // Utility
  recalculateMetrics: () => {
    set((state) => {
      const allContextItems = [
        ...state.contextItems,
        ...state.agents.flatMap((a) => a.contextItems),
      ];
      const metrics = calculatePerformanceMetrics(allContextItems);
      const totalTokens = metrics.totalTokens;

      return {
        metrics,
        totalTokens,
      };
    });
  },

  reset: () => {
    set((state) => ({
      ...extendedInitialState,
      isDarkMode: state.isDarkMode, // Preserve theme preference
    }));
  },
}));
