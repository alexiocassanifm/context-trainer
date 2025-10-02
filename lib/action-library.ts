// Action library for agent execution simulation
// These represent realistic actions agents perform during execution

export interface Action {
  id: string;
  name: string;
  description: string;
  tokenImpact: number; // How many tokens added to context
  relevantFor: string[]; // Which agent specialties use this action
  type: 'read' | 'search' | 'grep' | 'fetch' | 'analyze' | 'compute';
}

export const ACTION_LIBRARY: Action[] = [
  // Read actions (add large chunks of content)
  {
    id: 'read-api-docs',
    name: 'Read("docs/api.md")',
    description: 'Reading API documentation',
    tokenImpact: 12000,
    relevantFor: ['research', 'technical', 'documentation'],
    type: 'read',
  },
  {
    id: 'read-architecture',
    name: 'Read("architecture/system-design.md")',
    description: 'Reading system architecture documentation',
    tokenImpact: 15000,
    relevantFor: ['research', 'technical', 'architecture'],
    type: 'read',
  },
  {
    id: 'read-database-schema',
    name: 'Read("database/schema.sql")',
    description: 'Reading database schema definition',
    tokenImpact: 8500,
    relevantFor: ['data', 'technical', 'database'],
    type: 'read',
  },
  {
    id: 'read-user-guide',
    name: 'Read("docs/user-guide.md")',
    description: 'Reading user documentation',
    tokenImpact: 10000,
    relevantFor: ['documentation', 'content', 'user-experience'],
    type: 'read',
  },
  {
    id: 'read-changelog',
    name: 'Read("CHANGELOG.md")',
    description: 'Reading version history and changes',
    tokenImpact: 6500,
    relevantFor: ['research', 'documentation'],
    type: 'read',
  },
  {
    id: 'read-config',
    name: 'Read("config/settings.json")',
    description: 'Reading configuration files',
    tokenImpact: 3200,
    relevantFor: ['technical', 'security', 'configuration'],
    type: 'read',
  },
  {
    id: 'read-test-results',
    name: 'Read("tests/results.log")',
    description: 'Reading test execution results',
    tokenImpact: 7800,
    relevantFor: ['quality', 'testing', 'technical'],
    type: 'read',
  },

  // Search actions (retrieve relevant snippets)
  {
    id: 'search-auth',
    name: 'Search("authentication methods")',
    description: 'Searching for authentication patterns',
    tokenImpact: 8000,
    relevantFor: ['research', 'security', 'technical'],
    type: 'search',
  },
  {
    id: 'search-errors',
    name: 'Search("error handling")',
    description: 'Searching for error handling code',
    tokenImpact: 6500,
    relevantFor: ['quality', 'technical', 'debugging'],
    type: 'search',
  },
  {
    id: 'search-performance',
    name: 'Search("performance optimization")',
    description: 'Searching for performance-related code',
    tokenImpact: 9200,
    relevantFor: ['performance', 'technical', 'optimization'],
    type: 'search',
  },
  {
    id: 'search-api-endpoints',
    name: 'Search("API endpoints")',
    description: 'Finding all API route definitions',
    tokenImpact: 7500,
    relevantFor: ['research', 'technical', 'api'],
    type: 'search',
  },
  {
    id: 'search-data-models',
    name: 'Search("data models")',
    description: 'Finding data structure definitions',
    tokenImpact: 8800,
    relevantFor: ['data', 'technical', 'architecture'],
    type: 'search',
  },

  // Grep actions (pattern matching)
  {
    id: 'grep-endpoints',
    name: 'Grep("POST /api")',
    description: 'Finding POST endpoint definitions',
    tokenImpact: 5500,
    relevantFor: ['research', 'technical', 'api'],
    type: 'grep',
  },
  {
    id: 'grep-imports',
    name: 'Grep("^import")',
    description: 'Extracting all import statements',
    tokenImpact: 12000,
    relevantFor: ['technical', 'dependencies', 'architecture'],
    type: 'grep',
  },
  {
    id: 'grep-todos',
    name: 'Grep("TODO|FIXME")',
    description: 'Finding code comments with action items',
    tokenImpact: 4200,
    relevantFor: ['quality', 'documentation', 'planning'],
    type: 'grep',
  },
  {
    id: 'grep-sql-queries',
    name: 'Grep("SELECT .* FROM")',
    description: 'Extracting SQL query patterns',
    tokenImpact: 9500,
    relevantFor: ['data', 'database', 'technical'],
    type: 'grep',
  },
  {
    id: 'grep-env-vars',
    name: 'Grep("process.env")',
    description: 'Finding environment variable usage',
    tokenImpact: 3800,
    relevantFor: ['security', 'configuration', 'technical'],
    type: 'grep',
  },

  // Fetch actions (external data)
  {
    id: 'fetch-external-api',
    name: 'WebFetch("https://api.example.com/docs")',
    description: 'Fetching external API documentation',
    tokenImpact: 11000,
    relevantFor: ['research', 'integration', 'api'],
    type: 'fetch',
  },
  {
    id: 'fetch-dependencies',
    name: 'WebFetch("npm package documentation")',
    description: 'Fetching dependency documentation',
    tokenImpact: 13500,
    relevantFor: ['research', 'dependencies', 'technical'],
    type: 'fetch',
  },

  // Analysis actions (computed results)
  {
    id: 'analyze-complexity',
    name: 'Analyze(code complexity)',
    description: 'Computing code complexity metrics',
    tokenImpact: 6800,
    relevantFor: ['quality', 'technical', 'analysis'],
    type: 'analyze',
  },
  {
    id: 'analyze-dependencies',
    name: 'Analyze(dependency graph)',
    description: 'Building dependency relationship map',
    tokenImpact: 14000,
    relevantFor: ['architecture', 'technical', 'dependencies'],
    type: 'analyze',
  },
  {
    id: 'analyze-security',
    name: 'Analyze(security vulnerabilities)',
    description: 'Scanning for security issues',
    tokenImpact: 10500,
    relevantFor: ['security', 'quality', 'audit'],
    type: 'analyze',
  },
  {
    id: 'analyze-performance',
    name: 'Analyze(performance bottlenecks)',
    description: 'Identifying performance issues',
    tokenImpact: 9200,
    relevantFor: ['performance', 'optimization', 'technical'],
    type: 'analyze',
  },

  // Compute actions (data processing)
  {
    id: 'compute-statistics',
    name: 'Compute(code statistics)',
    description: 'Calculating code metrics and statistics',
    tokenImpact: 5500,
    relevantFor: ['data', 'analysis', 'metrics'],
    type: 'compute',
  },
  {
    id: 'compute-test-coverage',
    name: 'Compute(test coverage report)',
    description: 'Computing test coverage percentages',
    tokenImpact: 7200,
    relevantFor: ['quality', 'testing', 'metrics'],
    type: 'compute',
  },
];

// Helper function to get actions relevant for a specialty
export function getActionsForSpecialty(
  specialty: string,
  maxActions: number = 5
): Action[] {
  const relevantActions = ACTION_LIBRARY.filter((action) =>
    action.relevantFor.includes(specialty.toLowerCase())
  );

  // Shuffle and take up to maxActions
  const shuffled = [...relevantActions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, maxActions);
}

// Agent specialties and their typical behavior
export const AGENT_SPECIALTIES = [
  {
    id: 'research',
    name: 'Research Specialist',
    description: 'Analyzes documentation and extracts key information',
    preferredActions: ['read', 'search', 'grep'],
    typicalActionCount: 5,
    color: '#3B82F6', // blue
  },
  {
    id: 'data',
    name: 'Data Analyst',
    description: 'Works with data structures and databases',
    preferredActions: ['read', 'grep', 'analyze', 'compute'],
    typicalActionCount: 4,
    color: '#10B981', // green
  },
  {
    id: 'security',
    name: 'Security Auditor',
    description: 'Identifies security vulnerabilities and risks',
    preferredActions: ['search', 'grep', 'analyze'],
    typicalActionCount: 4,
    color: '#EF4444', // red
  },
  {
    id: 'performance',
    name: 'Performance Analyst',
    description: 'Optimizes code and identifies bottlenecks',
    preferredActions: ['analyze', 'compute', 'search'],
    typicalActionCount: 4,
    color: '#F59E0B', // amber
  },
  {
    id: 'documentation',
    name: 'Documentation Writer',
    description: 'Creates and improves documentation',
    preferredActions: ['read', 'search'],
    typicalActionCount: 4,
    color: '#8B5CF6', // purple
  },
  {
    id: 'quality',
    name: 'Quality Assurance',
    description: 'Tests and validates code quality',
    preferredActions: ['read', 'compute', 'analyze'],
    typicalActionCount: 4,
    color: '#06B6D4', // cyan
  },
];

// Helper to get specialty by ID
export function getSpecialtyById(id: string) {
  return AGENT_SPECIALTIES.find((s) => s.id === id);
}
