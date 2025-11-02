import { Scenario, DocumentTemplate, Tool } from './types';

// Funzione per caricare i dati scenario localizzati
export async function getLocalizedScenarioData(locale: string): Promise<{
  DOCUMENT_TEMPLATES: DocumentTemplate[];
  TRAINING_SCENARIOS: Scenario[];
}> {
  if (locale === 'it') {
    const { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS } = await import('./scenario-data-it');
    return { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS };
  }

  // Default to English
  const { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS } = await import('./scenario-data');
  return { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS };
}

// Funzione per caricare i tools localizzati
export async function getLocalizedToolLibrary(locale: string): Promise<Tool[]> {
  if (locale === 'it') {
    const { TOOL_LIBRARY } = await import('./tool-library-it');
    return TOOL_LIBRARY;
  }

  // Default to English
  const { TOOL_LIBRARY } = await import('./tool-library');
  return TOOL_LIBRARY;
}

// Versioni sincrone per use client components
export function getLocalizedScenarioDataSync(locale: string): {
  DOCUMENT_TEMPLATES: DocumentTemplate[];
  TRAINING_SCENARIOS: Scenario[];
} {
  if (locale === 'it') {
    const { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS } = require('./scenario-data-it');
    return { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS };
  }

  // Default to English
  const { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS } = require('./scenario-data');
  return { DOCUMENT_TEMPLATES, TRAINING_SCENARIOS };
}

export function getLocalizedToolLibrarySync(locale: string): Tool[] {
  if (locale === 'it') {
    const { TOOL_LIBRARY } = require('./tool-library-it');
    return TOOL_LIBRARY;
  }

  // Default to English
  const { TOOL_LIBRARY } = require('./tool-library');
  return TOOL_LIBRARY;
}
