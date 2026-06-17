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
    id: 'large-legal',
    name: 'Legal Documentation',
    size: 'large',
    tokens: 55000,
    description: 'Complete legal contracts and compliance documents',
    relevant: true,
  },
  {
    id: 'large-whitepaper',
    name: 'Research Whitepaper',
    size: 'large',
    tokens: 48000,
    description: 'In-depth technical research paper',
    relevant: true,
  },
  {
    id: 'large-handbook',
    name: 'Employee Handbook',
    size: 'large',
    tokens: 42000,
    description: 'Complete employee policies and procedures',
    relevant: true,
  },
  {
    id: 'medium-slides',
    name: 'Presentation Slides',
    size: 'medium',
    tokens: 8000,
    description: 'Quarterly business review presentation',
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
  // Skills Revolution Scenario - Traditional Documentation Bundles
  {
    id: 'bundle-pdf-docs',
    name: 'PDF API Documentation (Complete)',
    size: 'large',
    tokens: 50000,
    description: 'Comprehensive PDF manipulation API reference with all methods, parameters, and examples',
    relevant: true,
  },
  {
    id: 'bundle-excel-guide',
    name: 'Excel Processing Guide (Complete)',
    size: 'large',
    tokens: 40000,
    description: 'Full Excel processing documentation covering reading, writing, formulas, and formatting',
    relevant: true,
  },
  {
    id: 'bundle-report-templates',
    name: 'Report Templates Library (Complete)',
    size: 'large',
    tokens: 35000,
    description: 'Complete collection of report templates, styles, and generation examples',
    relevant: true,
  },
  // Skills Revolution Scenario - Task Documents
  {
    id: 'data-spreadsheet',
    name: 'Customer Data Spreadsheet',
    size: 'medium',
    tokens: 15000,
    description: 'Excel file with customer sales data to be processed',
    relevant: true,
  },
  {
    id: 'source-pdf',
    name: 'Source PDF Document',
    size: 'medium',
    tokens: 10000,
    description: 'PDF document that needs to be analyzed and included in report',
    relevant: true,
  },
  // Skills Revolution Scenario - Skills (these will be added as special skill items)
  // Note: These are marked as 'custom' size but will be converted to skill type when added
  {
    id: 'skill-pdf',
    name: 'PDF Skill (Tier 1)',
    size: 'small',
    tokens: 100,
    description: '⚡ Skill: PDF manipulation - Tier 1 (Metadata only). Triggers to 5.1k when needed. 50k resources accessed on-demand.',
    relevant: true,
  },
  {
    id: 'skill-excel',
    name: 'Excel Skill (Tier 1)',
    size: 'small',
    tokens: 100,
    description: '⚡ Skill: Excel processing - Tier 1 (Metadata only). Triggers to 4.9k when needed. 40k resources accessed on-demand.',
    relevant: true,
  },
  {
    id: 'skill-report',
    name: 'Report Skill (Tier 1)',
    size: 'small',
    tokens: 100,
    description: '⚡ Skill: Report generation - Tier 1 (Metadata only). Triggers to 4.6k when needed. 35k resources accessed on-demand.',
    relevant: true,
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
    availableDocumentIds: [
      'small-meeting',
      'small-email',
      'medium-spec',
      'medium-research',
      'medium-slides',
      'large-annual',
      'large-manual',
      'large-legal',
      'large-whitepaper',
      'large-handbook',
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
        description: 'Add 2-3 relevant documents',
        instruction:
          'Add "Meeting Notes" and "Email Thread" (and optionally one more document). Total: > 2,500 tokens.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Add Tools',
        description: 'Load 10 relevant tools',
        instruction:
          'Select 10 tools from the library. Each adds 100-500 tokens. Watch the total token count increase in the left panel.',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Performance Check',
        description: 'Check the performance metrics',
        instruction:
          'Notice the focus score is still excellent (95-100). Quality estimate is "Excellent" and context is still very manageable.',
        completed: false,
      },
      {
        id: 'step-5',
        title: 'Add Medium Documents',
        description: 'Add 2 medium-sized documents',
        instruction:
          'Add "Product Specification" and "Market Research". Watch the token counter jump significantly in the left panel.',
        completed: false,
      },
      {
        id: 'step-6',
        title: 'Still in Good Shape',
        description: 'Check metrics after adding medium documents',
        instruction:
          'You\'re now around 32K tokens but NO warning yet! The degradation threshold is 75K. Focus score should still be excellent (95-98).',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Add More Tools',
        description: 'Load 20 more tools (30 total)',
        instruction:
          'Add another 20 tools. Check the left panel - Focus score should still be excellent (95-97) and you\'re now at the optimal tool limit of 30.',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Add Large Documents',
        description: 'Add 2 large documents',
        instruction:
          'Add "Annual Report" and "Technical Manual". Watch tokens jump to 100K+ range, crossing the 75K warning threshold! Focus score drops to low 80s.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Warning Zone',
        description: 'Entered critical zone',
        instruction:
          'Warning: "Context approaching 150k tokens." Focus score drops to low 70s as penalties steepen beyond 75K.',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Add More Content',
        description: 'Push past 180k tokens',
        instruction:
          'Add 2-3 more large documents. CRITICAL warning appears. Focus score drops to upper 50s/low 60s.',
        completed: false,
      },
      {
        id: 'step-11',
        title: 'Solution Time',
        description: 'Apply context compaction',
        instruction:
          'Use the "Context Compact" tactic button. Watch tokens drop by 70% as all documents get compressed (180K → ~54K). Focus score immediately jumps back to 85+!',
        completed: false,
      },
      {
        id: 'step-12',
        title: 'Prune Tools',
        description: 'Remove unnecessary tools',
        instruction:
          'Use tool pruning to keep only 10-15 relevant tools. This removes a few thousand tokens and you\'re back to optimal range. Focus score stays at 95+.',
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
    availableDocumentIds: [
      'small-meeting',
      'small-email',
      'medium-spec',
      'poisoned-roadmap',
      'correct-roadmap',
      'poisoned-financials',
      'poisoned-competitor',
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
    availableDocumentIds: [
      'medium-spec',
      'medium-research',
    ],
    availableToolIds: [
      'web_search',
      'document_search',
      'code_search',
      'file_read',
      'file_write',
      'file_list',
      'file_delete',
      'pdf_extract',
      'db_query',
      'db_insert',
      'db_update',
      'db_schema',
      'api_get',
      'api_post',
      'api_put',
      'api_auth',
      'calculate',
      'format_text',
      'validate_data',
      'parse_json',
      'send_email',
      'hash_data',
      'analyze_sentiment',
      'summarize_text',
      'classify_content',
      'analyze_code',
      'generate_report',
      'visualize_data',
      'csv_parse',
      'image_process',
      'compress_data',
      'parse_xml',
    ],
    failureMode: 'confusion',
    steps: [
      {
        id: 'step-1',
        title: 'Load All Tools',
        description: 'Start with maximum tools',
        instruction: 'Load all 32 available tools. Each adds 100-500 tokens. Watch the Tool Count reach 32 in the left panel.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Notice the Warning',
        description: 'System flags tool overload',
        instruction:
          'Warning: "Too many tools loaded (32). Optimal range is 5-30." Having too many tools creates analysis paralysis.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Add Task Context',
        description: 'Add relevant documents',
        instruction:
          'Add "Product Specification" and "Market Research" documents from the Documents panel. The total token count should increase to 30K+ range.',
        completed: false,
        expectedMetrics: {
          toolCount: { min: 30, max: 32 },
          totalTokens: { min: 28000, max: 40000 },
        },
      },
      {
        id: 'step-4',
        title: 'Simulate Query',
        description: 'Ask to analyze data',
        instruction:
          'Click "Run Query" below to ask about market position. Notice how having 32 tools causes confusion and slower, scattered responses.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'Analyze our market position.',
            expectedOutput: 'Based on market research data, our position shows strong growth in mid-market segment. Using web_search and document_search tools, I found key insights: 35% market share growth, positive customer sentiment (analyze_sentiment), and competitive advantages in B2B partnerships. Report generated with visualize_data.',
            corruptedOutput: 'Let me analyze... I have 32 tools available. Should I use db_query? Or maybe file_read? Wait, also code_search could work. Actually, web_search seems relevant. But I also see api_get, send_email, csv_parse, image_process... Let me check with calculate. Or should I use analyze_code? This is taking longer than expected. Found some market data but also accidentally queried the database and checked multiple APIs. Results are scattered. (⚠️ CONFUSED: Too many tool options causing analysis paralysis)',
            showComparison: true,
            failureMode: 'tool-overload',
            toolThreshold: 15,
          },
        },
      },
      {
        id: 'step-5',
        title: 'Focus Score Check',
        description: 'Confusion vs Token Count',
        instruction:
          'Important lesson: Focus Score is still high (95-97)! It mainly measures token count, not confusion. But look at the query result above - the AI is CONFUSED with 32 tools causing analysis paralysis. This is the "Tool Overload Crisis" - not about tokens, but about decision paralysis!',
        completed: false,
        expectedMetrics: {
          toolCount: { min: 30, max: 32 },
          totalTokens: { min: 28000, max: 40000 },
        },
      },
      {
        id: 'step-6',
        title: 'Prune to Relevant Tools',
        description: 'Keep only tools needed for market analysis',
        instruction:
          'For market analysis, you only need: web_search, document_search, analyze_sentiment, generate_report, visualize_data (~5 specific tools). Use the "Prune Tools" tactic button to keep only the first 10 tools. Watch tokens decrease significantly.',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Clarity Restored',
        description: 'Reduced decision space',
        instruction: 'With only 10 tools, the AI has clarity! The Focus Score stays high (95-98) and token count decreases slightly. More importantly: the AI can now CHOOSE CONFIDENTLY from a focused toolset. Run another query to see clear, decisive responses!',
        completed: false,
        expectedMetrics: {
          focusScore: { min: 95, max: 100 },
          toolCount: { min: 8, max: 10 },
          totalTokens: { min: 22000, max: 28000 },
        },
      },
      {
        id: 'step-8',
        title: 'Key Lesson Learned',
        description: 'Focus Score ≠ Confusion',
        instruction:
          'Critical insight:\n\n**Focus Score** (token-based): Was 95-97 before, still 95-98 after\n**Response Quality** (decision-based): Was CONFUSED before, now CLEAR after\n\nTool overload causes ANALYSIS PARALYSIS, not just token problems. Selective tool loading = faster decisions + better reasoning. Quality over quantity!',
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

  // Scenario 4: The Skills Revolution
  {
    id: 'skills-revolution',
    title: 'The Skills Revolution',
    description:
      'Discover how skills use progressive disclosure to provide unlimited knowledge without context penalties.',
    difficulty: 'intermediate',
    estimatedTime: 15,
    learningObjectives: [
      'Understand the 3-tier progressive disclosure model',
      'See how skills load metadata-only until triggered',
      'Learn why skills enable unbounded complexity',
      'Compare traditional vs skills-based context usage',
    ],
    availableDocumentIds: [
      // Traditional documentation bundles
      'bundle-pdf-docs',
      'bundle-excel-guide',
      'bundle-report-templates',
      // Task documents
      'data-spreadsheet',
      'source-pdf',
      // Skills
      'skill-pdf',
      'skill-excel',
      'skill-report',
    ],
    failureMode: 'distraction',
    steps: [
      {
        id: 'step-1',
        title: 'The Challenge',
        description: 'Complex task requiring extensive documentation',
        instruction:
          'Imagine you need to build a system that manipulates PDFs, processes Excel files, and generates reports. Each requires extensive documentation.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Traditional Approach: Load All Documentation',
        description: 'Add complete documentation bundles',
        instruction:
          'Add all three documentation bundles from the Documents panel: "PDF API Documentation (Complete)", "Excel Processing Guide (Complete)", and "Report Templates Library (Complete)". Total: 125,000 tokens!',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 120000, max: 130000 },
        },
      },
      {
        id: 'step-3',
        title: 'Context Explosion',
        description: 'Check the damage',
        instruction:
          'Warning: "Context size above 32k tokens!" Focus Score drops to ~56 (Fair). And you haven\'t even started working yet - this is just the documentation! You\'re already at 125,000 tokens before doing any actual work.',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 120000, max: 130000 },
          focusScore: { min: 54, max: 60 },
        },
      },
      {
        id: 'step-4',
        title: 'Add the Actual Work',
        description: 'Load documents to process',
        instruction:
          'Now add the actual task documents: "Customer Data Spreadsheet" and "Source PDF Document". Total: 150,000 tokens. Focus Score drops further to ~51 (Fair). Still not good enough!',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 145000, max: 155000 },
          focusScore: { min: 49, max: 54 },
        },
      },
      {
        id: 'step-5',
        title: 'The Query Test',
        description: 'Try to work with this context',
        instruction:
          'Click "Run Query" below. Notice how the AI is confused and slow, drowning in documentation before it even attempts the task.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'Create a PDF report from the Excel customer data',
            expectedOutput:
              'I\'ll process the customer data from Excel, extract key metrics, and generate a professional PDF report with visualizations and insights.',
            corruptedOutput:
              'Let me search through the documentation... I see PDF methods, Excel functions, report templates... There are 847 PDF API methods to consider... Which Excel reading approach should I use? I found 23 report template options... This is overwhelming. Let me start over and review the documentation again... (⚠️ OVERLOADED: 150k tokens of docs causing analysis paralysis)',
            showComparison: true,
            failureMode: 'document-overload',
            tokenThreshold: 100000,
          },
        },
      },
      {
        id: 'step-6',
        title: 'The Problem',
        description: 'Impossible tradeoff',
        instruction:
          'Traditional approach forces a choice: Load all documentation (context explosion) OR work without knowledge (poor results). There must be a better way...',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Clear Context & Introduce Skills',
        description: 'Start fresh with skills',
        instruction:
          'Use "Context Reset" in the Tactics panel to clear everything. Now we\'ll try the Skills approach instead.',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Tier 1: Load Skills Metadata Only',
        description: 'Skills start in metadata-only mode',
        instruction:
          'Click the Skills panel (⚡ tab next to Documents). Find the 3 skills: "PDF Skill (Tier 1)", "Excel Skill (Tier 1)", and "Report Skill (Tier 1)". Add all 3. Each loads ONLY metadata (name + description) = 100 tokens each. Total: 300 tokens! Watch the animation below show how skills load in tiers (press Play ▶️, it will pause after each skill). Check the Context Status panel on the left to see they appear as "Tier 1: Metadata".',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 250, max: 350 },
        },
        interactive: {
          type: 'progressive-disclosure-visual',
          config: {
            mode: 'tier-animation',
            skills: [
              {
                name: 'PDF Skill',
                metadataTokens: 100,
                instructionsTokens: 5000,
                resourcesSize: 50000,
                color: 'bg-blue-500',
              },
              {
                name: 'Excel Skill',
                metadataTokens: 100,
                instructionsTokens: 4800,
                resourcesSize: 40000,
                color: 'bg-green-500',
              },
              {
                name: 'Report Skill',
                metadataTokens: 100,
                instructionsTokens: 4500,
                resourcesSize: 35000,
                color: 'bg-purple-500',
              },
            ],
          },
        },
      },
      {
        id: 'step-9',
        title: 'Add Task Documents',
        description: 'Add the actual work',
        instruction:
          'Add "Customer Data Spreadsheet" and "Source PDF Document" again. Total: 25,300 tokens (300 skills + 25,000 documents). Focus Score: ~88 (Excellent)! Notice the massive difference from traditional approach.',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 24000, max: 26000 },
          focusScore: { min: 85, max: 95 },
        },
      },
      {
        id: 'step-10',
        title: 'Tier 2: Skill Triggered',
        description: 'Watch progressive loading',
        instruction:
          'When the query mentions "Excel", the Excel-skill automatically triggers, loading its full instructions (4.8k tokens). Total: 30.1k. Focus Score: ~87 (Excellent). Still maintains excellent performance! The animation below shows this triggering.',
        completed: false,
        interactive: {
          type: 'progressive-disclosure-visual',
          config: {
            mode: 'tier-animation',
            skills: [
              {
                name: 'Excel Skill',
                metadataTokens: 100,
                instructionsTokens: 4800,
                resourcesSize: 40000,
                color: 'bg-green-500',
              },
            ],
          },
        },
      },
      {
        id: 'step-11',
        title: 'Tier 3: Resource Access',
        description: 'On-demand without context penalty',
        instruction:
          'The Excel-skill accesses 40k tokens of reference materials (formula examples, formatting guides) via filesystem WITHOUT loading them into context. Accessed: 40k. Context consumed: 0k additional! This is the magic of progressive disclosure.',
        completed: false,
        interactive: {
          type: 'progressive-disclosure-visual',
          config: {
            mode: 'tier-animation',
            skills: [
              {
                name: 'Excel Skill',
                metadataTokens: 100,
                instructionsTokens: 4800,
                resourcesSize: 40000,
                color: 'bg-green-500',
              },
            ],
          },
        },
      },
      {
        id: 'step-12',
        title: 'The Revolution',
        description: 'Side-by-side comparison',
        instruction:
          'Compare the approaches:\n\n**Traditional:** 150k tokens upfront, Focus: 51 (Fair), Confused responses\n\n**Skills:** 30k tokens (80% reduction!), Focus: 87 (Excellent), Fast & accurate responses\n\n**Key Lesson:** Skills load knowledge progressively (Metadata → Instructions → Resources). You get unlimited power with minimal context penalties. This changes everything!',
        completed: false,
        interactive: {
          type: 'progressive-disclosure-visual',
          config: {
            mode: 'comparison',
            skills: [
              {
                name: 'PDF Skill',
                metadataTokens: 100,
                instructionsTokens: 5000,
                resourcesSize: 50000,
                color: 'bg-blue-500',
              },
              {
                name: 'Excel Skill',
                metadataTokens: 100,
                instructionsTokens: 4800,
                resourcesSize: 40000,
                color: 'bg-green-500',
              },
              {
                name: 'Report Skill',
                metadataTokens: 100,
                instructionsTokens: 4500,
                resourcesSize: 35000,
                color: 'bg-purple-500',
              },
            ],
            showComparison: true,
            traditionalTokens: 150000,
          },
        },
      },
    ],
  },

  // Scenario 5: The Multi-Agent Rescue
  {
    id: 'multi-agent-rescue',
    title: 'The Multi-Agent Rescue',
    description:
      'Learn how specialized agents compress context through expertise, enabling orchestrators to work efficiently.',
    difficulty: 'advanced',
    estimatedTime: 20,
    learningObjectives: [
      'Understand that tools occupy context (~200 tokens each)',
      'See how context grows dynamically during execution',
      'Learn compression through specialization (large input → small output)',
      'Grasp orchestrator efficiency (receives only condensed outputs)',
    ],
    availableDocumentIds: [
      'medium-spec',
      'medium-research',
      'large-annual',
      'large-manual',
    ],
    failureMode: 'confusion',
    steps: [
      {
        id: 'step-1',
        title: 'Understand Tool Overhead',
        description: 'Learn that tools consume context',
        instruction:
          'Go to the Tools tab. Notice: 32 tools available. Each tool = 100-500 tokens. Loading all 32 would consume significant tokens BEFORE doing any work!',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Single Agent Problem',
        description: 'Visualize single-agent overload',
        instruction:
          'A single general agent would need ALL 32 tools + large context during execution → 180K+ peak context → Focus score drops below 35/100!',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Go to Agents Tab',
        description: 'Access the multi-agent system',
        instruction:
          'Click the "Agents" tab (4th tab). This is where you create specialized agents.',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Create Research Agent',
        description: 'First specialized agent',
        instruction:
          'Create agent: Name = "Research Specialist", Specialty = Research, Select only 8-10 relevant tools. Watch the agent\'s initial context in the card. TIP: You can create just ONE agent - a Master Orchestrator will automatically coordinate it!',
        completed: false,
      },
      {
        id: 'step-5',
        title: 'Create Data Agent (Optional)',
        description: 'Second specialized agent',
        instruction:
          'Create agent: Name = "Data Analyst", Specialty = Data, Select 8-10 data/analysis tools. Each agent stays lean with focused toolset. (Optional: Creates a more comprehensive demo)',
        completed: false,
      },
      {
        id: 'step-6',
        title: 'Create Security Agent (Optional)',
        description: 'Third specialized agent',
        instruction:
          'Create agent: Name = "Security Auditor", Specialty = Security, Select 8-10 security tools. Notice how specialization keeps context small. (Optional)',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Execute Multi-Agent System',
        description: 'Run all agents',
        instruction:
          'Click "Execute Multi-Agent System". The execution modal will open showing a progressive timeline. Use Play ▶️ to auto-advance or Step ⏭️ to go one action at a time!',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Observe Dynamic Context Growth',
        description: 'See context building during execution',
        instruction:
          'Watch each step appear in the timeline! Each agent shows: Initial 3.5k → Peak 50-70k tokens as they read files, search, analyze. Use Pause ⏸️ to stop and examine any step. This dynamic growth is NORMAL and OK!',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'The Compression Magic',
        description: 'Key insight: Large input → Small output',
        instruction:
          'Each agent processes 50-70k tokens but outputs only 2.5k tokens! Compression ratio: ~95%. This is the power of specialization.',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Orchestrator Efficiency',
        description: 'See how orchestrator stays lean',
        instruction:
          'Scroll to Orchestrator section. It receives only condensed outputs from specialist agents (small total tokens). Focus score: 95/100! It NEVER reads the original files.',
        completed: false,
      },
      {
        id: 'step-11',
        title: 'Compare Approaches',
        description: 'Single vs Multi-Agent',
        instruction:
          'Review comparison card: Single agent (180K context, focus < 35) vs Multi-agent (orchestrator stays lean, focus 95+). Massive token reduction!',
        completed: false,
      },
      {
        id: 'step-12',
        title: 'Key Takeaway',
        description: 'Why this works',
        instruction:
          'Specialized agents COMPRESS through expertise. Each knows what matters in its domain. The orchestrator synthesizes condensed insights, not raw data. This is how multi-agent systems scale!',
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
    availableDocumentIds: [
      'small-meeting',
      'small-email',
      'medium-spec',
      'medium-research',
      'large-annual',
      'large-manual',
      'irrelevant-cookbook',
      'irrelevant-novel',
      'poisoned-roadmap',
      'correct-roadmap',
      'poisoned-financials',
    ],
    availableToolIds: [
      'web_search',
      'document_search',
      'code_search',
      'file_read',
      'file_write',
      'file_list',
      'file_delete',
      'pdf_extract',
      'db_query',
      'db_insert',
      'db_update',
      'db_schema',
      'api_get',
      'api_post',
      'api_put',
      'api_auth',
      'calculate',
      'format_text',
      'validate_data',
      'parse_json',
      'send_email',
      'hash_data',
      'analyze_sentiment',
      'summarize_text',
      'classify_content',
      'analyze_code',
      'generate_report',
      'visualize_data',
      'csv_parse',
      'image_process',
      'compress_data',
      'parse_xml',
    ],
    steps: [
      {
        id: 'step-1',
        title: 'Broken System',
        description: 'Analyze the problem',
        instruction:
          'Scenario: 190k tokens, 32 tools, poisoned doc present, 60% irrelevant content, quality: 15.',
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
