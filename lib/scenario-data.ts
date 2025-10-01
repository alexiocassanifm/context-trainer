import { Scenario, DocumentTemplate } from './types';

export const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'small-meeting',
    name: 'Meeting Notes',
    size: 'small',
    tokens: 1000,
    description: 'Quick meeting notes from team sync',
    relevant: true,
  },
  {
    id: 'small-email',
    name: 'Email Thread',
    size: 'small',
    tokens: 1500,
    description: 'Email conversation with client',
    relevant: true,
  },
  {
    id: 'medium-spec',
    name: 'Product Specification',
    size: 'medium',
    tokens: 10000,
    description: 'Detailed product requirements document',
    relevant: true,
  },
  {
    id: 'medium-research',
    name: 'Market Research',
    size: 'medium',
    tokens: 12000,
    description: 'Comprehensive market analysis report',
    relevant: true,
  },
  {
    id: 'large-annual',
    name: 'Annual Report',
    size: 'large',
    tokens: 50000,
    description: 'Complete annual financial report',
    relevant: true,
  },
  {
    id: 'large-manual',
    name: 'Technical Manual',
    size: 'large',
    tokens: 45000,
    description: 'Full system documentation',
    relevant: true,
  },
  {
    id: 'irrelevant-cookbook',
    name: 'Cookbook Recipes',
    size: 'medium',
    tokens: 8000,
    description: 'Collection of cooking recipes',
    relevant: false,
  },
  {
    id: 'irrelevant-novel',
    name: 'Science Fiction Novel',
    size: 'large',
    tokens: 60000,
    description: 'Complete novel unrelated to work',
    relevant: false,
  },
  {
    id: 'poisoned-roadmap',
    name: 'Product Roadmap (Outdated)',
    size: 'medium',
    tokens: 9000,
    description: 'Outdated product roadmap with incorrect timelines and cancelled features',
    relevant: true,
    poisoned: true,
  },
  {
    id: 'correct-roadmap',
    name: 'Product Roadmap (Current)',
    size: 'medium',
    tokens: 9500,
    description: 'Current product roadmap with accurate timelines and enterprise SaaS strategy',
    relevant: true,
    poisoned: false,
  },
  {
    id: 'poisoned-financials',
    name: 'Financial Projections (Corrupted)',
    size: 'medium',
    tokens: 11000,
    description: 'Financial data with calculation errors and wrong figures',
    relevant: true,
    poisoned: true,
  },
  {
    id: 'poisoned-competitor',
    name: 'Competitor Analysis (Unverified)',
    size: 'small',
    tokens: 1200,
    description: 'Unverified competitor information with false claims',
    relevant: false,
    poisoned: true,
  },
];

export const TRAINING_SCENARIOS: Scenario[] = [
  // Scenario 1: The Growing Context Monster
  {
    id: 'growing-monster',
    title: 'The Growing Context Monster',
    description:
      'Learn how context grows and when it becomes problematic. Experience the degradation firsthand.',
    difficulty: 'beginner',
    estimatedTime: 10,
    learningObjectives: [
      'Understand token counting and limits',
      'Recognize context degradation symptoms',
      'Learn when to apply pruning strategies',
    ],
    failureMode: 'distraction',
    steps: [
      {
        id: 'step-1',
        title: 'Start Fresh',
        description: 'Begin with an empty context',
        instruction: 'Notice the context meter starts at 0 tokens. Everything is fast and focused.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Add Essential Documents',
        description: 'Add 3 relevant small documents',
        instruction:
          'Add "Meeting Notes", "Email Thread", and one more small document. Total: ~4,500 tokens.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Add Tools',
        description: 'Load 10 relevant tools',
        instruction:
          'Select 10 tools from the library. Notice each adds 100-500 tokens. Total: ~8,000 tokens.',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Performance Check',
        description: 'Check the performance metrics',
        instruction:
          'Notice the focus score is still high (85-95). Quality estimate is "Excellent".',
        completed: false,
      },
      {
        id: 'step-5',
        title: 'Add Medium Documents',
        description: 'Add 2 medium-sized documents',
        instruction:
          'Add "Product Specification" and "Market Research". Total: ~30,000 tokens.',
        completed: false,
      },
      {
        id: 'step-6',
        title: 'Cross 32k Threshold',
        description: 'Notice the first warning',
        instruction:
          'Warning appears: "Context size above 32k tokens." This is the degradation threshold.',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Add More Tools',
        description: 'Load 20 more tools (30 total)',
        instruction:
          'Add another 20 tools. Total: ~40,000 tokens. Focus score drops to 70-80.',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Add Large Documents',
        description: 'Add 2 large documents',
        instruction:
          'Add "Annual Report" and "Technical Manual". Total: ~135,000 tokens.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Warning Zone',
        description: 'Entered critical zone',
        instruction:
          'Warning: "Context approaching 150k tokens." Focus score drops to 40-50.',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Add More Content',
        description: 'Push past 180k tokens',
        instruction:
          'Add 2-3 more large documents. CRITICAL warning appears. Focus score under 30.',
        completed: false,
      },
      {
        id: 'step-11',
        title: 'Solution Time',
        description: 'Apply summarization',
        instruction:
          'Use the "Summarize History" tactic. Watch tokens drop by 80%. Performance improves immediately.',
        completed: false,
      },
      {
        id: 'step-12',
        title: 'Prune Tools',
        description: 'Remove unnecessary tools',
        instruction:
          'Use tool pruning to keep only 10-15 relevant tools. Focus score returns to 75+.',
        completed: false,
      },
    ],
  },

  // Scenario 2: The Poisoned Goal
  {
    id: 'poisoned-goal',
    title: 'The Poisoned Goal',
    description:
      'See how a single error in context propagates through all subsequent reasoning.',
    difficulty: 'beginner',
    estimatedTime: 8,
    learningObjectives: [
      'Recognize context poisoning symptoms',
      'Understand error propagation',
      'Learn when context reset is necessary',
    ],
    failureMode: 'poisoning',
    steps: [
      {
        id: 'step-1',
        title: 'Set Up Clean Context',
        description: 'Start with good context',
        instruction: 'Add 3 relevant documents and 10 tools. Everything looks good.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Inject Poisoned Content',
        description: 'Add document with errors',
        instruction:
          'Add a document marked as "poisoned". It contains incorrect information.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Notice the Warning',
        description: 'System detects poisoning',
        instruction:
          'Warning: "POISONED CONTENT detected. All subsequent reasoning may be corrupted."',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Simulated Query 1',
        description: 'Run a simple query',
        instruction:
          'Click "Run Query" below to ask about product strategy. Notice how the poisoned document affects the response.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'What is our product strategy?',
            expectedOutput: 'Our product strategy focuses on enterprise SaaS solutions with a Q3 2025 launch targeting mid-market companies. We prioritize B2B partnerships and long-term customer relationships.',
            corruptedOutput: 'Our product strategy prioritizes consumer mobile apps with a Q1 2024 launch targeting individual users. We focus on app store optimization and viral growth. (⚠️ INCORRECT: Based on outdated roadmap)',
            showComparison: false,
          },
        },
      },
      {
        id: 'step-5',
        title: 'Error Compounds',
        description: 'Second query builds on error',
        instruction:
          'Run a follow-up query. Watch how it builds on the previous wrong answer, creating a chain of errors.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'Based on that strategy, what should we prioritize?',
            expectedOutput: 'Based on enterprise SaaS strategy, prioritize: 1) Enterprise sales team expansion, 2) B2B partnership development, 3) API integration capabilities, 4) Enterprise security certifications.',
            corruptedOutput: 'Based on mobile app strategy, prioritize: 1) App store optimization, 2) Influencer marketing campaigns, 3) In-app purchase features, 4) Social sharing functionality. (⚠️ INCORRECT: Built on previous error)',
            showComparison: true,
          },
        },
      },
      {
        id: 'step-6',
        title: 'Propagation Visual',
        description: 'See the error chain',
        instruction:
          'Click "Play" to watch the animated visualization of how errors cascade through the reasoning chain.',
        completed: false,
        interactive: {
          type: 'error-chain-visual',
          config: {
            nodes: [
              {
                id: 'doc-poisoned',
                label: 'Outdated Roadmap',
                type: 'document',
                isPoisoned: true,
                content: 'Consumer mobile app launch Q1 2024, app store focus',
              },
              {
                id: 'query-1',
                label: 'Query 1',
                type: 'query',
                content: 'What is our product strategy?',
              },
              {
                id: 'response-1',
                label: 'Response 1',
                type: 'response',
                isPoisoned: true,
                content: 'Focus on mobile apps and viral growth',
              },
              {
                id: 'query-2',
                label: 'Query 2',
                type: 'query',
                content: 'What should we prioritize?',
              },
              {
                id: 'response-2',
                label: 'Response 2',
                type: 'response',
                isPoisoned: true,
                content: 'App store optimization and influencer marketing',
              },
              {
                id: 'query-3',
                label: 'Query 3',
                type: 'query',
                content: 'How should we allocate budget?',
              },
              {
                id: 'response-3',
                label: 'Response 3',
                type: 'response',
                isPoisoned: true,
                content: 'Invest in app marketing and social campaigns',
              },
            ],
            connections: [
              [0, 1],
              [1, 2],
              [2, 3],
              [3, 4],
              [4, 5],
              [5, 6],
            ],
          },
        },
      },
      {
        id: 'step-7',
        title: 'Attempt to Fix',
        description: 'Try adding correct information',
        instruction:
          'Add the correct "Product Roadmap (Current)" document from the Documents panel. Then click "Play" below to see if this fixes the error propagation chain.',
        completed: false,
        interactive: {
          type: 'error-chain-visual',
          config: {
            nodes: [
              {
                id: 'doc-poisoned',
                label: 'Outdated Roadmap',
                type: 'document',
                isPoisoned: true,
                content: 'Consumer mobile app launch Q1 2024, app store focus',
              },
              {
                id: 'doc-correct',
                label: 'Current Roadmap',
                type: 'document',
                isPoisoned: false,
                content: 'Enterprise SaaS launch Q3 2025, B2B partnerships',
              },
              {
                id: 'query-1',
                label: 'Query 1',
                type: 'query',
                content: 'What is our product strategy?',
              },
              {
                id: 'response-1',
                label: 'Response 1',
                type: 'response',
                isPoisoned: true,
                content: 'Strategy is unclear: mix of mobile app and enterprise SaaS mentions',
              },
              {
                id: 'query-2',
                label: 'Query 2',
                type: 'query',
                content: 'What should we prioritize?',
              },
              {
                id: 'response-2',
                label: 'Response 2',
                type: 'response',
                isPoisoned: true,
                content: 'Conflicting priorities: both app store and B2B mentioned',
              },
            ],
            connections: [
              [0, 2],
              [1, 2],
              [2, 3],
              [3, 4],
              [4, 5],
            ],
          },
        },
      },
      {
        id: 'step-8',
        title: 'Solution: Context Reset',
        description: 'Only way to fix poisoned context',
        instruction:
          'Notice: You cannot remove individual documents (Remove button is disabled). In real conversation-based AI, once content is sent, it\'s permanent. Use "Context Reset" in the Tactics panel to clear everything and start fresh.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Clean Response',
        description: 'Same query, better answer',
        instruction:
          'After reset, add only the correct "Product Roadmap (Current)" document. Now queries return accurate, consistent responses.',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Lesson Learned',
        description: 'Key takeaway',
        instruction:
          '⚠️ Critical Lesson: In conversation-based AI systems (ChatGPT, Claude, etc.), context is IMMUTABLE. Once poisoned documents are in the conversation, you cannot remove them. Adding correct information doesn\'t fix it. Context reset is the ONLY solution. This is why being careful about what you add to context is crucial.',
        completed: false,
      },
    ],
  },

  // Scenario 3: Tool Overload Crisis
  {
    id: 'tool-overload',
    title: 'Tool Overload Crisis',
    description: 'Experience the confusion that comes from loading too many tools.',
    difficulty: 'intermediate',
    estimatedTime: 12,
    learningObjectives: [
      'Understand optimal tool range',
      'Recognize tool selection confusion',
      'Practice strategic tool pruning',
    ],
    failureMode: 'confusion',
    steps: [
      {
        id: 'step-1',
        title: 'Load All Tools',
        description: 'Start with maximum tools',
        instruction: 'Load all 50 available tools. Each adds 100-500 tokens = ~15,000 tokens.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Notice the Warning',
        description: 'System flags tool overload',
        instruction:
          'Warning: "Too many tools loaded (50). Optimal range is 5-15."',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Add Task Context',
        description: 'Add relevant documents',
        instruction:
          'Add "Product Specification" and "Market Research" documents from the Documents panel. Check that the total token count reaches around 35,000-38,000 tokens.',
        completed: false,
        expectedMetrics: {
          toolCount: { min: 48, max: 50 },
          totalTokens: { min: 35000, max: 40000 },
        },
      },
      {
        id: 'step-4',
        title: 'Simulate Query',
        description: 'Ask to analyze data',
        instruction:
          'Click "Run Query" below to ask about market position. Notice how having 50 tools causes confusion and slower, scattered responses.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'Analyze our market position.',
            expectedOutput: 'Based on market research data, our position shows strong growth in mid-market segment. Using web_search and document_search tools, I found key insights: 35% market share growth, positive customer sentiment (analyze_sentiment), and competitive advantages in B2B partnerships. Report generated with visualize_data.',
            corruptedOutput: 'Let me analyze... I have 50 tools available. Should I use database_query? Or maybe file_manager? Wait, also sql_executor could work. Actually, web_search seems relevant. But I also see calendar_manager and email_sender... Let me check with calculate_metrics. Or should I use code_interpreter? This is taking longer than expected. Found some market data but also accidentally queried the contacts database and checked the weather API. Results are scattered. (⚠️ CONFUSED: Too many tool options causing analysis paralysis)',
            showComparison: true,
            failureMode: 'tool-overload',
            toolThreshold: 20,
          },
        },
      },
      {
        id: 'step-5',
        title: 'Focus Score Drop',
        description: 'Performance metrics suffer',
        instruction:
          'Check the Focus Score in the left panel. With 50 tools loaded, it should be critically low (0-10), showing "Critical - Context severely compromised." This demonstrates how tool overload destroys performance, even with relevant documents. The metrics checkpoint below will verify your progress.',
        completed: false,
        expectedMetrics: {
          toolCount: { min: 48, max: 50 },
          totalTokens: { min: 35000, max: 40000 },
        },
      },
      {
        id: 'step-6',
        title: 'Prune to Relevant Tools',
        description: 'Keep only tools needed for market analysis',
        instruction:
          'For market analysis, you only need: web_search, document_search, analyze_sentiment, generate_report, visualize_data. Use the "Prune Tools" tactic button to reduce to optimal range (5-15 tools). Tokens will drop to ~25,000.',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Performance Improvement',
        description: 'Metrics improve immediately',
        instruction: 'Check the Focus Score now - it should jump dramatically to 85+, showing "Excellent - Focused, relevant context." Notice how much better performance is with fewer tools!',
        completed: false,
        expectedMetrics: {
          focusScore: { min: 85, max: 100 },
          toolCount: { min: 10, max: 15 },
          totalTokens: { min: 23000, max: 28000 },
        },
      },
      {
        id: 'step-8',
        title: 'Side-by-Side Comparison',
        description: 'Compare both approaches',
        instruction:
          'Reflect on the dramatic improvement:\n\n**Before (50 tools):** Focus Score was 0-10 (Critical)\n**After (15 tools):** Focus Score is now 85-100 (Excellent)\n\nThis 10x improvement demonstrates why selective tool loading is crucial for AI performance. More tools ≠ better results. Focused context = better reasoning.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Optimal Range Lesson',
        description: 'Understand the principle',
        instruction:
          'More tools ≠ better performance. Selective tool loading improves focus and reduces confusion.',
        completed: false,
      },
    ],
  },

  // Scenario 4: The Multi-Agent Rescue
  {
    id: 'multi-agent-rescue',
    title: 'The Multi-Agent Rescue',
    description:
      'Learn when and how to use context isolation with specialized agents.',
    difficulty: 'intermediate',
    estimatedTime: 15,
    learningObjectives: [
      'Understand context isolation benefits',
      'Learn multi-agent coordination',
      'Practice context quarantine tactics',
    ],
    failureMode: 'clash',
    steps: [
      {
        id: 'step-1',
        title: 'Complex Task Setup',
        description: 'Define multi-faceted problem',
        instruction:
          'Task: Analyze financial data, summarize market trends, generate technical report. All at once.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Single Agent Approach',
        description: 'Try with one agent',
        instruction:
          'Create one agent with all documents (6 large docs) and all tools (30). Total: ~180,000 tokens.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Performance Degradation',
        description: 'Agent struggles',
        instruction:
          'Query execution is slow, confused between tasks, quality score: 35.',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Context Clash',
        description: 'Conflicting information',
        instruction:
          'Financial docs conflict with market docs. Agent gives inconsistent answers.',
        completed: false,
      },
      {
        id: 'step-5',
        title: 'Isolation Strategy',
        description: 'Plan multi-agent approach',
        instruction:
          'Strategy: Create 3 specialized agents - Financial Analyst, Market Researcher, Report Writer.',
        completed: false,
      },
      {
        id: 'step-6',
        title: 'Create Financial Agent',
        description: 'First specialized agent',
        instruction:
          'Agent 1: "Financial Analyst" - Only financial docs (50k), only db/analysis tools (8). Isolated context.',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Create Market Agent',
        description: 'Second specialized agent',
        instruction:
          'Agent 2: "Market Researcher" - Only market docs (40k), only search/analysis tools (10). Isolated.',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Create Report Agent',
        description: 'Third specialized agent',
        instruction:
          'Agent 3: "Report Writer" - Only summaries from agents 1&2 (5k), only formatting tools (5). Isolated.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Execute in Parallel',
        description: 'Run all agents',
        instruction:
          'Agents 1&2 run simultaneously (isolated contexts). Agent 3 waits for their outputs.',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Performance Comparison',
        description: 'Measure improvement',
        instruction:
          'Single agent: 180k tokens, quality 35, time 10s. Multi-agent: 3x50k (isolated), quality 90, time 6s.',
        completed: false,
      },
      {
        id: 'step-11',
        title: 'Hierarchy Visualization',
        description: 'See agent tree',
        instruction:
          'Tree diagram shows: Main Task → [Financial Agent, Market Agent] → Report Agent.',
        completed: false,
      },
      {
        id: 'step-12',
        title: 'Isolation Benefits',
        description: 'Key lessons',
        instruction:
          'Context quarantine prevents clashes, enables parallelism, improves focus, scales better.',
        completed: false,
      },
    ],
  },

  // Scenario 5: Master Fix Challenge
  {
    id: 'master-challenge',
    title: 'Master Fix Challenge',
    description:
      'Apply all learned tactics to fix a complex failing scenario. Test your skills.',
    difficulty: 'advanced',
    estimatedTime: 20,
    learningObjectives: [
      'Apply multiple optimization tactics',
      'Diagnose complex context issues',
      'Achieve optimal performance score',
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Broken System',
        description: 'Analyze the problem',
        instruction:
          'Scenario: 190k tokens, 45 tools, poisoned doc present, 60% irrelevant content, quality: 15.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Identify All Issues',
        description: 'List problems found',
        instruction:
          'Find: (1) Context poisoning, (2) Context distraction, (3) Tool confusion, (4) Context clash.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Tactic 1: Remove Poison',
        description: 'Clear poisoned content',
        instruction:
          'Identify and remove poisoned document. Warning disappears. Quality: 15→25.',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Tactic 2: Prune Irrelevant',
        description: 'Remove irrelevant documents',
        instruction:
          'Remove 8 irrelevant documents. Tokens: 190k→110k. Relevance ratio: 40%→75%. Quality: 25→40.',
        completed: false,
      },
      {
        id: 'step-5',
        title: 'Tactic 3: Tool Pruning',
        description: 'Reduce tool count',
        instruction:
          'Keep only 12 relevant tools. Tokens: 110k→95k. Focus score: 35→60. Quality: 40→55.',
        completed: false,
      },
      {
        id: 'step-6',
        title: 'Tactic 4: Enable RAG',
        description: 'Turn on RAG filtering',
        instruction:
          'Enable RAG to select only relevant docs per query. Effective tokens for queries: 95k→30k. Quality: 55→70.',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Tactic 5: Summarize History',
        description: 'Compress conversation',
        instruction:
          'Apply summarization to history. Tokens: 95k→80k. Quality: 70→78.',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Tactic 6: Context Isolation',
        description: 'Create specialized agents',
        instruction:
          'Split into 2 isolated agents for different tasks. Effective context per agent: 40k. Quality: 78→88.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Final Check',
        description: 'Review all metrics',
        instruction:
          'Total tokens: 80k (was 190k). Focus score: 92 (was 25). Quality: Excellent (was Critical).',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Success Criteria',
        description: 'Achieved targets',
        instruction:
          'Target: Quality >85, Tokens <100k, Focus >85. Actual: Quality 88, Tokens 80k, Focus 92. SUCCESS!',
        completed: false,
      },
      {
        id: 'step-11',
        title: 'Tactics Summary',
        description: 'Review what was applied',
        instruction:
          'Used: Poison removal, pruning, tool optimization, RAG, summarization, isolation. All 6 tactics!',
        completed: false,
      },
      {
        id: 'step-12',
        title: 'Master Certificate',
        description: 'Completion badge',
        instruction:
          'Congratulations! You\'ve mastered context management. Badge unlocked: "Context Master".',
        completed: false,
      },
    ],
  },
];

export function getScenarioById(id: string): Scenario | undefined {
  return TRAINING_SCENARIOS.find(scenario => scenario.id === id);
}

export function getScenariosByDifficulty(
  difficulty: Scenario['difficulty']
): Scenario[] {
  return TRAINING_SCENARIOS.filter(scenario => scenario.difficulty === difficulty);
}
