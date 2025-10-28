import { Agent, ContextItem, Tool } from './types';
import { generateId, delay } from './utils';

export async function simulateAgentExecution(
  agent: Agent,
  query: string,
  onProgress?: (step: string) => void
): Promise<{ output: string; tokensUsed: number; duration: number }> {
  const startTime = Date.now();
  let tokensUsed = 0;

  // Step 1: Loading context
  if (onProgress) onProgress('Loading context...');
  await delay(500);
  tokensUsed += agent.contextItems.reduce((sum, item) => sum + item.tokens, 0);

  // Step 2: Tool selection
  if (onProgress) onProgress('Selecting tools...');
  await delay(700);
  const toolsToUse = selectRelevantTools(agent.tools, query);
  tokensUsed += toolsToUse.length * 200; // Average tool call overhead

  // Step 3: RAG retrieval (if enabled)
  if (agent.ragEnabled) {
    if (onProgress) onProgress('Retrieving relevant documents...');
    await delay(800);
    tokensUsed += 2000; // RAG overhead
  }

  // Step 4: Processing
  if (onProgress) onProgress('Processing query...');
  await delay(1000);

  // Step 5: Generating response
  if (onProgress) onProgress('Generating response...');
  await delay(600);
  const responseTokens = Math.floor(Math.random() * 500) + 200;
  tokensUsed += responseTokens;

  const duration = Date.now() - startTime;

  // Simulate quality based on context
  const quality = calculateSimulatedQuality(agent, toolsToUse.length);

  return {
    output: generateSimulatedOutput(query, quality),
    tokensUsed,
    duration,
  };
}

function selectRelevantTools(tools: Tool[], query: string): Tool[] {
  // Simulate tool selection - in reality would be more sophisticated
  const keywords = query.toLowerCase().split(' ');
  const relevant = tools.filter(tool => {
    const toolDesc = tool.description.toLowerCase();
    return keywords.some(keyword => toolDesc.includes(keyword));
  });

  // Return some tools even if no perfect match
  return relevant.length > 0 ? relevant.slice(0, 5) : tools.slice(0, 3);
}

function calculateSimulatedQuality(agent: Agent, toolsUsed: number): number {
  let quality = 80;

  // Penalize for too many context items
  if (agent.contextItems.length > 20) {
    quality -= (agent.contextItems.length - 20) * 2;
  }

  // Penalize for irrelevant items
  const irrelevantCount = agent.contextItems.filter(
    item => item.relevant === false
  ).length;
  quality -= irrelevantCount * 5;

  // Penalize for poisoned content
  if (agent.contextItems.some(item => item.poisoned)) {
    quality -= 30;
  }

  // Penalize for too many tools
  if (agent.tools.length > 30) {
    quality -= 20;
  }

  // Bonus for RAG
  if (agent.ragEnabled) {
    quality += 10;
  }

  // Bonus for isolation when needed
  if (agent.isolated && agent.contextItems.length > 15) {
    quality += 15;
  }

  return Math.max(0, Math.min(100, quality));
}

function generateSimulatedOutput(query: string, quality: number): string {
  if (quality >= 80) {
    return `High-quality response to "${query}". Clear, focused, and accurate with relevant context.`;
  } else if (quality >= 60) {
    return `Acceptable response to "${query}". Some minor issues but generally correct.`;
  } else if (quality >= 40) {
    return `Suboptimal response to "${query}". Contains distractions and potential inaccuracies.`;
  } else {
    return `Poor response to "${query}". Confused, inconsistent, may contain errors from context pollution.`;
  }
}

export function createDocument(
  name: string,
  tokens: number,
  relevant: boolean = true,
  poisoned: boolean = false
): ContextItem {
  return {
    id: generateId(),
    type: 'document',
    name,
    tokens,
    relevant,
    poisoned,
    timestamp: Date.now(),
    description: `Document with ${tokens.toLocaleString()} tokens`,
  };
}

export function createTool(
  name: string,
  description: string,
  category: Tool['category'],
  relevant: boolean = true
): Tool {
  return {
    id: generateId(),
    name,
    description,
    tokens: Math.floor(Math.random() * 400) + 100, // 100-500 tokens
    category,
    relevant,
  };
}

export function createAgent(
  name: string,
  tools: Tool[],
  ragEnabled: boolean = false,
  isolated: boolean = false,
  parentId?: string
): Agent {
  return {
    id: generateId(),
    name,
    tools,
    ragEnabled,
    isolated,
    parentId,
    contextItems: [],
    status: 'idle',
    createdAt: Date.now(),
  };
}

export function summarizeContext(items: ContextItem[]): ContextItem[] {
  // Simulate context summarization - keeps recent and relevant items
  const historyItems = items.filter(item => item.type === 'history');

  if (historyItems.length <= 5) {
    return items; // Not enough to summarize
  }

  // Keep last 2 history items, create summary for rest
  const recentHistory = historyItems.slice(-2);
  const oldHistory = historyItems.slice(0, -2);

  const summaryTokens = Math.floor(
    oldHistory.reduce((sum, item) => sum + item.tokens, 0) * 0.2
  );

  const summary: ContextItem = {
    id: generateId(),
    type: 'history',
    name: 'Conversation Summary',
    tokens: summaryTokens,
    relevant: true,
    timestamp: Date.now(),
    description: `Summarized ${oldHistory.length} previous exchanges`,
  };

  // Return non-history items + summary + recent history
  return [
    ...items.filter(item => item.type !== 'history'),
    summary,
    ...recentHistory,
  ];
}

export function pruneIrrelevantTools(tools: Tool[]): Tool[] {
  return tools.filter(tool => tool.relevant !== false);
}

export function offloadToScratchpad(
  items: ContextItem[],
  itemsToOffload: string[]
): { active: ContextItem[]; scratchpad: ContextItem[] } {
  const active: ContextItem[] = [];
  const scratchpad: ContextItem[] = [];

  items.forEach(item => {
    if (itemsToOffload.includes(item.id)) {
      scratchpad.push(item);
    } else {
      active.push(item);
    }
  });

  return { active, scratchpad };
}

export function detectContextClash(items: ContextItem[]): {
  hasClash: boolean;
  clashingItems: [ContextItem, ContextItem][];
} {
  const documents = items.filter(item => item.type === 'document');
  const clashingPairs: [ContextItem, ContextItem][] = [];

  // Simple simulation: documents with similar names but different relevance might clash
  for (let i = 0; i < documents.length; i++) {
    for (let j = i + 1; j < documents.length; j++) {
      const doc1 = documents[i];
      const doc2 = documents[j];

      // Simulate clash detection
      if (
        (doc1.relevant && doc2.relevant === false) ||
        (doc1.poisoned !== doc2.poisoned)
      ) {
        clashingPairs.push([doc1, doc2]);
      }
    }
  }

  return {
    hasClash: clashingPairs.length > 0,
    clashingItems: clashingPairs,
  };
}

export function applyRAGFiltering(
  documents: ContextItem[],
  query: string
): ContextItem[] {
  // Simulate RAG - return only relevant documents (top 3)
  const relevant = documents.filter(item => item.relevant !== false);
  return relevant.slice(0, 3);
}

// ============================================================================
// SKILLS MANAGEMENT FUNCTIONS
// ============================================================================

export function createSkill(
  name: string,
  metadataTokens: number,
  instructionsTokens: number,
  resourcesSize: number,
  description?: string
): ContextItem {
  return {
    id: generateId(),
    type: 'skill',
    name,
    tokens: metadataTokens, // Initial token count (Tier 1)
    relevant: true,
    timestamp: Date.now(),
    description: description || `Skill with progressive disclosure: Tier 1 (${metadataTokens}), Tier 2 (+${instructionsTokens}), Tier 3 (${resourcesSize} accessed)`,
    skill: {
      tier: 1,
      metadataTokens,
      instructionsTokens,
      resourcesSize,
      triggered: false,
      resourcesAccessed: false,
    },
  };
}

export function triggerSkill(skill: ContextItem): ContextItem {
  if (skill.type !== 'skill' || !skill.skill) {
    throw new Error('Can only trigger items of type "skill"');
  }

  if (skill.skill.tier !== 1) {
    // Already triggered
    return skill;
  }

  return {
    ...skill,
    tokens: skill.skill.metadataTokens + skill.skill.instructionsTokens,
    skill: {
      ...skill.skill,
      tier: 2,
      triggered: true,
    },
  };
}

export function accessSkillResources(skill: ContextItem): ContextItem {
  if (skill.type !== 'skill' || !skill.skill) {
    throw new Error('Can only access resources of items of type "skill"');
  }

  if (skill.skill.tier < 2) {
    throw new Error('Skill must be triggered (Tier 2) before accessing resources');
  }

  // Note: accessing resources does NOT increase token count
  // Resources are accessed via filesystem without loading into context
  return {
    ...skill,
    skill: {
      ...skill.skill,
      tier: 3,
      resourcesAccessed: true,
    },
  };
}

export function countSkills(items: ContextItem[]): {
  total: number;
  tier1: number;
  tier2: number;
  tier3: number;
} {
  const skills = items.filter(item => item.type === 'skill' && item.skill);

  return {
    total: skills.length,
    tier1: skills.filter(s => s.skill?.tier === 1).length,
    tier2: skills.filter(s => s.skill?.tier === 2).length,
    tier3: skills.filter(s => s.skill?.tier === 3).length,
  };
}
