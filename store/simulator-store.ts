import { create } from 'zustand';
import {
  SimulatorState,
  ContextItem,
  Agent,
  Tool,
  Scenario,
  SimulatedQuery,
} from '@/lib/types';
import { calculatePerformanceMetrics } from '@/lib/context-calculator';
import { createAgent, createDocument } from '@/lib/simulator-engine';
import { generateId } from '@/lib/utils';

interface SimulatorStore extends SimulatorState {
  // Context management
  addContextItem: (item: ContextItem) => void;
  removeContextItem: (id: string) => void;
  updateContextItem: (id: string, updates: Partial<ContextItem>) => void;
  clearContext: () => void;

  // Agent management
  addAgent: (agent: Agent) => void;
  removeAgent: (id: string) => void;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  selectAgent: (id: string | null) => void;
  addToolsToAgent: (agentId: string, tools: Tool[]) => void;
  removeToolFromAgent: (agentId: string, toolId: string) => void;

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

export const useSimulatorStore = create<SimulatorStore>((set, get) => ({
  ...initialState,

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
      ...initialState,
      isDarkMode: state.isDarkMode, // Preserve theme preference
    }));
  },
}));
