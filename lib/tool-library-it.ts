import { Tool } from './types';
import { createTool } from './simulator-engine';

export const TOOL_LIBRARY: Tool[] = [
  // Tools di ricerca (3)
  createTool('web_search', 'Cerca informazioni correnti su internet', 'search'),
  createTool('document_search', 'Cerca all\'interno dei documenti caricati', 'search'),
  createTool('code_search', 'Cerca nei repository di codice', 'search'),

  // Operazioni file (5)
  createTool('file_read', 'Legge il contenuto di un file', 'file'),
  createTool('file_write', 'Scrive o aggiorna un file', 'file'),
  createTool('file_list', 'Elenca i file in una directory', 'file'),
  createTool('file_delete', 'Elimina un file o una directory', 'file'),
  createTool('pdf_extract', 'Estrae testo da documenti PDF', 'file'),

  // Operazioni database (4)
  createTool('db_query', 'Esegue query SQL sul database', 'database'),
  createTool('db_insert', 'Inserisce record nel database', 'database'),
  createTool('db_update', 'Aggiorna record nel database', 'database'),
  createTool('db_schema', 'Recupera informazioni sullo schema del database', 'database'),

  // Operazioni API (4)
  createTool('api_get', 'Effettua richieste GET alle API', 'api'),
  createTool('api_post', 'Effettua richieste POST alle API', 'api'),
  createTool('api_put', 'Effettua richieste PUT alle API', 'api'),
  createTool('api_auth', 'Autentica con servizi esterni', 'api'),

  // Tools di utilità (6)
  createTool('calculate', 'Esegue calcoli matematici', 'utility'),
  createTool('format_text', 'Formatta e struttura il contenuto testuale', 'utility'),
  createTool('validate_data', 'Valida i dati rispetto agli schemi', 'utility'),
  createTool('parse_json', 'Analizza e manipola dati JSON', 'utility'),
  createTool('send_email', 'Invia notifiche email', 'utility'),
  createTool('hash_data', 'Crea hash crittografici', 'utility'),

  // Tools di analisi (6)
  createTool('analyze_sentiment', 'Analizza il sentiment nel testo', 'analysis'),
  createTool('summarize_text', 'Crea riassunti di documenti', 'analysis'),
  createTool('classify_content', 'Classifica contenuto in categorie', 'analysis'),
  createTool('analyze_code', 'Analizza qualità e pattern del codice', 'analysis'),
  createTool('generate_report', 'Genera report analitici', 'analysis'),
  createTool('visualize_data', 'Crea visualizzazioni dei dati', 'analysis'),

  // Tools di utilità aggiuntivi
  createTool('csv_parse', 'Analizza e manipola file CSV', 'file'),
  createTool('image_process', 'Elabora e analizza immagini', 'utility'),
  createTool('compress_data', 'Comprime o decomprime dati', 'utility'),
  createTool('parse_xml', 'Analizza e manipola dati XML', 'utility'),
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
