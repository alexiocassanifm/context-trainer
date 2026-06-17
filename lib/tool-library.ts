import { Tool } from './types';
import { createTool } from './simulator-engine';

export const TOOL_LIBRARY: Tool[] = [
  // Search tools (3)
  createTool('web_search', 'Search the internet for current information', 'search'),
  createTool('document_search', 'Search within loaded documents', 'search'),
  createTool('code_search', 'Search through code repositories', 'search'),

  // File operations (5)
  createTool('file_read', 'Read contents of a file', 'file'),
  createTool('file_write', 'Write or update a file', 'file'),
  createTool('file_list', 'List files in a directory', 'file'),
  createTool('file_delete', 'Delete a file or directory', 'file'),
  createTool('pdf_extract', 'Extract text from PDF documents', 'file'),

  // Database operations (4)
  createTool('db_query', 'Execute SQL queries on database', 'database'),
  createTool('db_insert', 'Insert records into database', 'database'),
  createTool('db_update', 'Update database records', 'database'),
  createTool('db_schema', 'Retrieve database schema information', 'database'),

  // API operations (4)
  createTool('api_get', 'Make GET requests to APIs', 'api'),
  createTool('api_post', 'Make POST requests to APIs', 'api'),
  createTool('api_put', 'Make PUT requests to APIs', 'api'),
  createTool('api_auth', 'Authenticate with external services', 'api'),

  // Utility tools (6)
  createTool('calculate', 'Perform mathematical calculations', 'utility'),
  createTool('format_text', 'Format and structure text content', 'utility'),
  createTool('validate_data', 'Validate data against schemas', 'utility'),
  createTool('parse_json', 'Parse and manipulate JSON data', 'utility'),
  createTool('send_email', 'Send email notifications', 'utility'),
  createTool('hash_data', 'Create cryptographic hashes', 'utility'),

  // Analysis tools (6)
  createTool('analyze_sentiment', 'Analyze sentiment in text', 'analysis'),
  createTool('summarize_text', 'Create summaries of documents', 'analysis'),
  createTool('classify_content', 'Classify content into categories', 'analysis'),
  createTool('analyze_code', 'Analyze code quality and patterns', 'analysis'),
  createTool('generate_report', 'Generate analytical reports', 'analysis'),
  createTool('visualize_data', 'Create data visualizations', 'analysis'),

  // Additional utility tools
  createTool('csv_parse', 'Parse and manipulate CSV files', 'file'),
  createTool('image_process', 'Process and analyze images', 'utility'),
  createTool('compress_data', 'Compress or decompress data', 'utility'),
  createTool('parse_xml', 'Parse and manipulate XML data', 'utility'),
];

export function getToolsByCategory(category: Tool['category']): Tool[] {
  return TOOL_LIBRARY.filter(tool => tool.category === category);
}

export function getRandomTools(count: number): Tool[] {
  const shuffled = [...TOOL_LIBRARY].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getRelevantTools(categories: Tool['category'][], count: number): Tool[] {
  const relevant = TOOL_LIBRARY.filter(tool => categories.includes(tool.category));
  return relevant.slice(0, count);
}

export function markToolsRelevant(tools: Tool[], relevantNames: string[]): Tool[] {
  return tools.map(tool => ({
    ...tool,
    relevant: relevantNames.includes(tool.name),
  }));
}
