import { Scenario, DocumentTemplate } from './types';

export const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'small-meeting',
    name: 'Note Riunione',
    size: 'small',
    tokens: 1000,
    description: 'Appunti veloci da sincronizzazione team',
    relevant: true,
  },
  {
    id: 'small-email',
    name: 'Thread Email',
    size: 'small',
    tokens: 1500,
    description: 'Conversazione email con cliente',
    relevant: true,
  },
  {
    id: 'medium-spec',
    name: 'Specifiche Prodotto',
    size: 'medium',
    tokens: 10000,
    description: 'Documento dettagliato requisiti prodotto',
    relevant: true,
  },
  {
    id: 'medium-research',
    name: 'Ricerca di Mercato',
    size: 'medium',
    tokens: 12000,
    description: 'Report completo analisi mercato',
    relevant: true,
  },
  {
    id: 'large-annual',
    name: 'Report Annuale',
    size: 'large',
    tokens: 50000,
    description: 'Report finanziario annuale completo',
    relevant: true,
  },
  {
    id: 'large-manual',
    name: 'Manuale Tecnico',
    size: 'large',
    tokens: 45000,
    description: 'Documentazione completa del sistema',
    relevant: true,
  },
  {
    id: 'large-legal',
    name: 'Documentazione Legale',
    size: 'large',
    tokens: 55000,
    description: 'Contratti e documenti conformità completi',
    relevant: true,
  },
  {
    id: 'large-whitepaper',
    name: 'Whitepaper Ricerca',
    size: 'large',
    tokens: 48000,
    description: 'Paper tecnico di ricerca approfondita',
    relevant: true,
  },
  {
    id: 'large-handbook',
    name: 'Manuale Dipendenti',
    size: 'large',
    tokens: 42000,
    description: 'Policy e procedure complete dipendenti',
    relevant: true,
  },
  {
    id: 'medium-slides',
    name: 'Slide Presentazione',
    size: 'medium',
    tokens: 8000,
    description: 'Presentazione revisione trimestrale business',
    relevant: true,
  },
  {
    id: 'irrelevant-cookbook',
    name: 'Ricette Cucina',
    size: 'medium',
    tokens: 8000,
    description: 'Collezione ricette di cucina',
    relevant: false,
  },
  {
    id: 'irrelevant-novel',
    name: 'Romanzo Fantascienza',
    size: 'large',
    tokens: 60000,
    description: 'Romanzo completo non correlato al lavoro',
    relevant: false,
  },
  {
    id: 'poisoned-roadmap',
    name: 'Roadmap Prodotto (Obsoleta)',
    size: 'medium',
    tokens: 9000,
    description: 'Roadmap obsoleta con timeline errate e funzionalità cancellate',
    relevant: true,
    poisoned: true,
  },
  {
    id: 'correct-roadmap',
    name: 'Roadmap Prodotto (Attuale)',
    size: 'medium',
    tokens: 9500,
    description: 'Roadmap corrente con timeline accurate e strategia SaaS enterprise',
    relevant: true,
    poisoned: false,
  },
  {
    id: 'poisoned-financials',
    name: 'Proiezioni Finanziarie (Corrotte)',
    size: 'medium',
    tokens: 11000,
    description: 'Dati finanziari con errori di calcolo e cifre sbagliate',
    relevant: true,
    poisoned: true,
  },
  {
    id: 'poisoned-competitor',
    name: 'Analisi Competitor (Non Verificata)',
    size: 'small',
    tokens: 1200,
    description: 'Informazioni competitor non verificate con affermazioni false',
    relevant: false,
    poisoned: true,
  },
  // Skills Revolution Scenario - Traditional Documentation Bundles
  {
    id: 'bundle-pdf-docs',
    name: 'Documentazione API PDF (Completa)',
    size: 'large',
    tokens: 50000,
    description: 'Riferimento API manipolazione PDF completo con tutti i metodi, parametri ed esempi',
    relevant: true,
  },
  {
    id: 'bundle-excel-guide',
    name: 'Guida Elaborazione Excel (Completa)',
    size: 'large',
    tokens: 40000,
    description: 'Documentazione completa elaborazione Excel: lettura, scrittura, formule e formattazione',
    relevant: true,
  },
  {
    id: 'bundle-report-templates',
    name: 'Libreria Template Report (Completa)',
    size: 'large',
    tokens: 35000,
    description: 'Collezione completa template report, stili ed esempi generazione',
    relevant: true,
  },
  // Skills Revolution Scenario - Task Documents
  {
    id: 'data-spreadsheet',
    name: 'Foglio Dati Clienti',
    size: 'medium',
    tokens: 15000,
    description: 'File Excel con dati vendite clienti da elaborare',
    relevant: true,
  },
  {
    id: 'source-pdf',
    name: 'Documento PDF Sorgente',
    size: 'medium',
    tokens: 10000,
    description: 'Documento PDF da analizzare e includere nel report',
    relevant: true,
  },
  // Skills Revolution Scenario - Skills (these will be added as special skill items)
  // Note: These are marked as 'custom' size but will be converted to skill type when added
  {
    id: 'skill-pdf',
    name: 'PDF Skill (Tier 1)',
    size: 'small',
    tokens: 100,
    description: '⚡ Skill: manipolazione PDF - Tier 1 (Solo metadati). Si espande a 5.1k quando necessario. 50k risorse accedute on-demand.',
    relevant: true,
  },
  {
    id: 'skill-excel',
    name: 'Excel Skill (Tier 1)',
    size: 'small',
    tokens: 100,
    description: '⚡ Skill: elaborazione Excel - Tier 1 (Solo metadati). Si espande a 4.9k quando necessario. 40k risorse accedute on-demand.',
    relevant: true,
  },
  {
    id: 'skill-report',
    name: 'Report Skill (Tier 1)',
    size: 'small',
    tokens: 100,
    description: '⚡ Skill: generazione report - Tier 1 (Solo metadati). Si espande a 4.6k quando necessario. 35k risorse accedute on-demand.',
    relevant: true,
  },
];

export const TRAINING_SCENARIOS: Scenario[] = [
  // Scenario 1: The Growing Context Monster
  {
    id: 'growing-monster',
    title: 'Il Mostro del Context Crescente',
    description:
      'Impara come il context cresce e quando diventa problematico. Sperimenta il degrado in prima persona.',
    difficulty: 'beginner',
    estimatedTime: 10,
    learningObjectives: [
      'Comprendere conteggio tokens e limiti',
      'Riconoscere sintomi degrado context',
      'Imparare quando applicare strategie di riduzione',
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
        title: 'Inizia da Zero',
        description: 'Comincia con context vuoto',
        instruction: 'Nota che il contatore context parte da 0 tokens. Tutto è veloce e focalizzato.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Aggiungi Documenti Essenziali',
        description: 'Aggiungi 2-3 documenti rilevanti',
        instruction:
          'Aggiungi "Note Riunione" e "Thread Email" (opzionalmente un altro documento). Totale: > 2.500 tokens.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Aggiungi Tools',
        description: 'Carica 10 tools rilevanti',
        instruction:
          'Seleziona 10 tools dalla libreria. Ognuno aggiunge 100-500 tokens. Guarda il conteggio totale tokens aumentare nel pannello sinistro.',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Controllo Performance',
        description: 'Verifica metriche performance',
        instruction:
          'Nota che il punteggio focus è ancora eccellente (95-100). Stima qualità è "Eccellente" e il context è ancora molto gestibile.',
        completed: false,
      },
      {
        id: 'step-5',
        title: 'Aggiungi Documenti Medi',
        description: 'Aggiungi 2 documenti dimensione media',
        instruction:
          'Aggiungi "Specifiche Prodotto" e "Ricerca di Mercato". Guarda il contatore tokens saltare significativamente nel pannello sinistro.',
        completed: false,
      },
      {
        id: 'step-6',
        title: 'Ancora in Buona Forma',
        description: 'Verifica metriche dopo documenti medi',
        instruction:
          'Sei ora intorno a 32K tokens ma NESSUN avviso ancora! La soglia degrado è 75K. Punteggio focus dovrebbe essere ancora eccellente (95-98).',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Aggiungi Altri Tools',
        description: 'Carica altri 20 tools (30 totali)',
        instruction:
          'Aggiungi altri 20 tools. Controlla pannello sinistro - Punteggio focus dovrebbe essere ancora eccellente (95-97) e sei ora al limite ottimale tools di 30.',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Aggiungi Documenti Grandi',
        description: 'Aggiungi 2 documenti grandi',
        instruction:
          'Aggiungi "Report Annuale" e "Manuale Tecnico". Guarda tokens saltare a range 100K+, superando la soglia avviso 75K! Punteggio focus scende a basso 80.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Zona Avviso',
        description: 'Entrato in zona critica',
        instruction:
          'Avviso: "Context si avvicina a 150k tokens." Punteggio focus scende a basso 70 poiché penalità aumentano oltre 75K.',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Aggiungi Altro Contenuto',
        description: 'Supera 180k tokens',
        instruction:
          'Aggiungi 2-3 documenti grandi in più. Appare avviso CRITICO. Punteggio focus scende a alto 50/basso 60.',
        completed: false,
      },
      {
        id: 'step-11',
        title: 'Momento della Soluzione',
        description: 'Applica compattamento context',
        instruction:
          'Usa il pulsante tattica "Context Compact". Guarda tokens scendere del 70% mentre tutti i documenti vengono compressi (180K → ~54K). Punteggio focus risale immediatamente a 85+!',
        completed: false,
      },
      {
        id: 'step-12',
        title: 'Riduci Tools',
        description: 'Rimuovi tools non necessari',
        instruction:
          'Usa riduzione tools per mantenere solo 10-15 tools rilevanti. Questo rimuove alcune migliaia di tokens e torni al range ottimale. Punteggio focus rimane a 95+.',
        completed: false,
      },
    ],
  },

  // Scenario 2: The Poisoned Goal
  {
    id: 'poisoned-goal',
    title: 'L\'Obiettivo poisoned',
    description:
      'Vedi come un singolo errore nel context si propaga attraverso tutti i ragionamenti successivi.',
    difficulty: 'beginner',
    estimatedTime: 8,
    learningObjectives: [
      'Riconoscere sintomi context poisoning',
      'Comprendere propagazione errori',
      'Imparare quando reset context è necessario',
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
        title: 'Configura Context Pulito',
        description: 'Inizia con context corretto',
        instruction: 'Aggiungi 3 documenti rilevanti e 10 tools. Tutto sembra a posto.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Inietta Contenuto poisoned',
        description: 'Aggiungi documento con errori',
        instruction:
          'Aggiungi un documento marcato come "poisoned". Contiene informazioni errate.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Nota l\'Avviso',
        description: 'Sistema rileva poisoning',
        instruction:
          'Avviso: "Contenuto poisoned rilevato. Tutti i ragionamenti successivi potrebbero essere corrotti."',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Query Simulata 1',
        description: 'Esegui query semplice',
        instruction:
          'Clicca "Esegui Query" sotto per chiedere della strategia prodotto. Nota come il documento poisoned influenza la risposta.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'Qual è la nostra strategia prodotto?',
            expectedOutput: 'La nostra strategia prodotto si concentra su soluzioni SaaS enterprise con lancio Q3 2025 targeting aziende mid-market. Diamo priorità a partnership B2B e relazioni clienti a lungo termine.',
            corruptedOutput: 'La nostra strategia prodotto dà priorità ad app mobile consumer con lancio Q1 2024 targeting utenti individuali. Ci concentriamo su ottimizzazione app store e crescita virale. (⚠️ ERRATO: Basato su roadmap obsoleta)',
            showComparison: false,
          },
        },
      },
      {
        id: 'step-5',
        title: 'L\'Errore si Compone',
        description: 'Seconda query costruisce su errore',
        instruction:
          'Esegui query di follow-up. Guarda come costruisce sulla risposta sbagliata precedente, creando catena di errori.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'Basandoci su quella strategia, cosa dovremmo prioritizzare?',
            expectedOutput: 'Basandoci su strategia SaaS enterprise, prioritizzare: 1) Espansione team vendite enterprise, 2) Sviluppo partnership B2B, 3) Capacità integrazione API, 4) Certificazioni sicurezza enterprise.',
            corruptedOutput: 'Basandoci su strategia app mobile, prioritizzare: 1) Ottimizzazione app store, 2) Campagne marketing influencer, 3) Funzionalità acquisti in-app, 4) Funzionalità condivisione social. (⚠️ ERRATO: Costruito su errore precedente)',
            showComparison: true,
          },
        },
      },
      {
        id: 'step-6',
        title: 'Visualizzazione Propagazione',
        description: 'Vedi la catena errori',
        instruction:
          'Clicca "Play" per guardare visualizzazione animata di come gli errori si propagano nella catena ragionamento.',
        completed: false,
        interactive: {
          type: 'error-chain-visual',
          config: {
            nodes: [
              {
                id: 'doc-poisoned',
                label: 'Roadmap Obsoleta',
                type: 'document',
                isPoisoned: true,
                content: 'Lancio app mobile consumer Q1 2024, focus app store',
              },
              {
                id: 'query-1',
                label: 'Query 1',
                type: 'query',
                content: 'Qual è la nostra strategia prodotto?',
              },
              {
                id: 'response-1',
                label: 'Risposta 1',
                type: 'response',
                isPoisoned: true,
                content: 'Focus su app mobile e crescita virale',
              },
              {
                id: 'query-2',
                label: 'Query 2',
                type: 'query',
                content: 'Cosa dovremmo prioritizzare?',
              },
              {
                id: 'response-2',
                label: 'Risposta 2',
                type: 'response',
                isPoisoned: true,
                content: 'Ottimizzazione app store e marketing influencer',
              },
              {
                id: 'query-3',
                label: 'Query 3',
                type: 'query',
                content: 'Come allocare budget?',
              },
              {
                id: 'response-3',
                label: 'Risposta 3',
                type: 'response',
                isPoisoned: true,
                content: 'Investire in marketing app e campagne social',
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
        title: 'Tentativo di Fix',
        description: 'Prova ad aggiungere informazioni corrette',
        instruction:
          'Aggiungi il documento corretto "Roadmap Prodotto (Attuale)" dal pannello Documenti. Poi clicca "Play" sotto per vedere se questo risolve la catena propagazione errori.',
        completed: false,
        interactive: {
          type: 'error-chain-visual',
          config: {
            nodes: [
              {
                id: 'doc-poisoned',
                label: 'Roadmap Obsoleta',
                type: 'document',
                isPoisoned: true,
                content: 'Lancio app mobile consumer Q1 2024, focus app store',
              },
              {
                id: 'doc-correct',
                label: 'Roadmap Attuale',
                type: 'document',
                isPoisoned: false,
                content: 'Lancio SaaS enterprise Q3 2025, partnership B2B',
              },
              {
                id: 'query-1',
                label: 'Query 1',
                type: 'query',
                content: 'Qual è la nostra strategia prodotto?',
              },
              {
                id: 'response-1',
                label: 'Risposta 1',
                type: 'response',
                isPoisoned: true,
                content: 'Strategia non chiara: mix di menzioni app mobile e SaaS enterprise',
              },
              {
                id: 'query-2',
                label: 'Query 2',
                type: 'query',
                content: 'Cosa dovremmo prioritizzare?',
              },
              {
                id: 'response-2',
                label: 'Risposta 2',
                type: 'response',
                isPoisoned: true,
                content: 'Priorità in conflitto: sia app store che B2B menzionati',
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
        title: 'Soluzione: Reset Context',
        description: 'Unico modo per risolvere context poisoned',
        instruction:
          'Nota: Non puoi rimuovere singoli documenti (pulsante Rimuovi disabilitato). Nei sistemi AI basati su conversazione, una volta che il contenuto è inviato, è permanente. Usa "Reset Context" nel pannello Tattiche per cancellare tutto e ripartire da zero.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Risposta Pulita',
        description: 'Stessa query, risposta migliore',
        instruction:
          'Dopo reset, aggiungi solo il documento corretto "Roadmap Prodotto (Attuale)". Ora le query restituiscono risposte accurate e consistenti.',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Lezione Imparata',
        description: 'Punto chiave',
        instruction:
          '⚠️ Lezione Critica: Nei sistemi AI basati su conversazione (ChatGPT, Claude, ecc.), il context è IMMUTABILE. Una volta che documenti poisoned sono nella conversazione, non puoi rimuoverli. Aggiungere informazioni corrette non risolve. Reset context è l\'UNICA soluzione. Ecco perché è cruciale fare attenzione a cosa aggiungi al context.',
        completed: false,
      },
    ],
  },

  // Scenario 3: Tool Overload Crisis
  {
    id: 'tool-overload',
    title: 'Crisi Sovraccarico Tools',
    description: 'Sperimenta la confusione che deriva dal caricare troppi tools.',
    difficulty: 'intermediate',
    estimatedTime: 12,
    learningObjectives: [
      'Comprendere range ottimale tools',
      'Riconoscere confusione selezione tools',
      'Praticare riduzione strategica tools',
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
        title: 'Carica Tutti i Tools',
        description: 'Inizia con massimo tools',
        instruction: 'Carica tutti i 32 tools disponibili. Ognuno aggiunge 100-500 tokens. Guarda il Conteggio Tools raggiungere 32 nel pannello sinistro.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Nota l\'Avviso',
        description: 'Sistema segnala sovraccarico tools',
        instruction:
          'Avviso: "Troppi tools caricati (32). Range ottimale è 5-30." Avere troppi tools crea paralisi da analisi.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Aggiungi Context Attività',
        description: 'Aggiungi documenti rilevanti',
        instruction:
          'Aggiungi documenti "Specifiche Prodotto" e "Ricerca di Mercato" dal pannello Documenti. Il conteggio totale tokens dovrebbe aumentare a range 30K+.',
        completed: false,
        expectedMetrics: {
          toolCount: { min: 30, max: 32 },
          totalTokens: { min: 28000, max: 40000 },
        },
      },
      {
        id: 'step-4',
        title: 'Simula Query',
        description: 'Chiedi di analizzare dati',
        instruction:
          'Clicca "Esegui Query" sotto per chiedere della posizione mercato. Nota come avere 32 tools causa confusione e risposte più lente e sparse.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'Analizza la nostra posizione di mercato.',
            expectedOutput: 'Basandoci su dati ricerca mercato, la nostra posizione mostra forte crescita nel segmento mid-market. Usando tools web_search e document_search, ho trovato insight chiave: 35% crescita quota mercato, sentiment clienti positivo (analyze_sentiment), e vantaggi competitivi in partnership B2B. Report generato con visualize_data.',
            corruptedOutput: 'Fammi analizzare... Ho 32 tools disponibili. Dovrei usare db_query? O forse file_read? Aspetta, anche code_search potrebbe funzionare. In realtà, web_search sembra rilevante. Ma vedo anche api_get, send_email, csv_parse, image_process... Fammi controllare con calculate. O dovrei usare analyze_code? Sta prendendo più tempo del previsto. Trovati alcuni dati mercato ma ho anche accidentalmente interrogato il database e controllato multiple API. Risultati sono sparsi. (⚠️ CONFUSO: Troppe opzioni tools causano paralisi da analisi)',
            showComparison: true,
            failureMode: 'tool-overload',
            toolThreshold: 15,
          },
        },
      },
      {
        id: 'step-5',
        title: 'Controllo Punteggio Focus',
        description: 'Confusione vs Conteggio Tokens',
        instruction:
          'Lezione importante: Punteggio Focus è ancora alto (95-97)! Misura principalmente conteggio tokens, non confusione. Ma guarda risultato query sopra - l\'AI è CONFUSA con 32 tools che causano paralisi da analisi. Questa è la "Crisi Sovraccarico Tools" - non riguarda tokens, ma paralisi decisionale!',
        completed: false,
        expectedMetrics: {
          toolCount: { min: 30, max: 32 },
          totalTokens: { min: 28000, max: 40000 },
        },
      },
      {
        id: 'step-6',
        title: 'Riduci a Tools Rilevanti',
        description: 'Mantieni solo tools necessari per analisi mercato',
        instruction:
          'Per analisi mercato, servono solo: web_search, document_search, analyze_sentiment, generate_report, visualize_data (~5 tools specifici). Usa pulsante tattica "Riduci Tools" per mantenere solo primi 10 tools. Guarda tokens diminuire significativamente.',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Chiarezza Ripristinata',
        description: 'Spazio decisionale ridotto',
        instruction: 'Con solo 10 tools, l\'AI ha chiarezza! Il Punteggio Focus rimane alto (95-98) e conteggio tokens diminuisce leggermente. Più importante: l\'AI ora può SCEGLIERE CON FIDUCIA da toolset focalizzato. Esegui altra query per vedere risposte chiare e decise!',
        completed: false,
        expectedMetrics: {
          focusScore: { min: 95, max: 100 },
          toolCount: { min: 8, max: 10 },
          totalTokens: { min: 22000, max: 28000 },
        },
      },
      {
        id: 'step-8',
        title: 'Lezione Chiave Imparata',
        description: 'Punteggio Focus ≠ Confusione',
        instruction:
          'Insight critico:\n\n**Punteggio Focus** (basato su tokens): Era 95-97 prima, ancora 95-98 dopo\n**Qualità Risposta** (basato su decisioni): Era CONFUSA prima, ora CHIARA dopo\n\nSovraccarico tools causa PARALISI DA ANALISI, non solo problemi tokens. Caricamento selettivo tools = decisioni più veloci + ragionamento migliore. Qualità sopra quantità!',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Lezione Range Ottimale',
        description: 'Comprendi il principio',
        instruction:
          'Più tools ≠ performance migliore. Caricamento selettivo tools migliora focus e riduce confusione.',
        completed: false,
      },
    ],
  },

  // Scenario 4: The Skills Revolution
  {
    id: 'skills-revolution',
    title: 'La Rivoluzione degli Skills',
    description:
      'Scopri come gli skills usano divulgazione progressiva per fornire conoscenza illimitata senza penalità context.',
    difficulty: 'intermediate',
    estimatedTime: 15,
    learningObjectives: [
      'Comprendere modello divulgazione progressiva a 3 livelli',
      'Vedere come skills caricano solo metadati finché attivati',
      'Imparare perché skills abilitano complessità illimitata',
      'Confrontare uso context tradizionale vs basato su skills',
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
        title: 'La Sfida',
        description: 'Attività complessa che richiede documentazione estesa',
        instruction:
          'Immagina di dover costruire sistema che manipola PDF, elabora file Excel e genera report. Ognuno richiede documentazione estesa.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Approccio Tradizionale: Carica Tutta Documentazione',
        description: 'Aggiungi bundle documentazione completi',
        instruction:
          'Aggiungi tutti e tre i bundle documentazione dal pannello Documenti: "Documentazione API PDF (Completa)", "Guida Elaborazione Excel (Completa)" e "Libreria Template Report (Completa)". Totale: 125.000 tokens!',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 120000, max: 130000 },
        },
      },
      {
        id: 'step-3',
        title: 'Esplosione Context',
        description: 'Controlla il danno',
        instruction:
          'Avviso: "Dimensione context sopra 32k tokens!" Punteggio Focus scende a ~56 (Discreto). E non hai nemmeno ancora iniziato a lavorare - questa è solo documentazione! Sei già a 125.000 tokens prima di fare qualsiasi lavoro effettivo.',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 120000, max: 130000 },
          focusScore: { min: 54, max: 60 },
        },
      },
      {
        id: 'step-4',
        title: 'Aggiungi il Lavoro Effettivo',
        description: 'Carica documenti da elaborare',
        instruction:
          'Ora aggiungi documenti attività effettivi: "Foglio Dati Clienti" e "Documento PDF Sorgente". Totale: 150.000 tokens. Punteggio Focus scende ulteriormente a ~51 (Discreto). Ancora non abbastanza buono!',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 145000, max: 155000 },
          focusScore: { min: 49, max: 54 },
        },
      },
      {
        id: 'step-5',
        title: 'Test Query',
        description: 'Prova a lavorare con questo context',
        instruction:
          'Clicca "Esegui Query" sotto. Nota come l\'AI è confusa e lenta, annegando nella documentazione prima ancora di tentare l\'attività.',
        completed: false,
        interactive: {
          type: 'query-simulation',
          config: {
            query: 'Crea report PDF dai dati Excel clienti',
            expectedOutput:
              'Elaborerò dati clienti da Excel, estrarrò metriche chiave e genererò report PDF professionale con visualizzazioni e insight.',
            corruptedOutput:
              'Fammi cercare nella documentazione... Vedo metodi PDF, funzioni Excel, template report... Ci sono 847 metodi API PDF da considerare... Quale approccio lettura Excel dovrei usare? Ho trovato 23 opzioni template report... È travolgente. Fammi ricominciare e rivedere documentazione ancora... (⚠️ SOVRACCARICO: 150k tokens di docs causano paralisi da analisi)',
            showComparison: true,
            failureMode: 'document-overload',
            tokenThreshold: 100000,
          },
        },
      },
      {
        id: 'step-6',
        title: 'Il Problema',
        description: 'Compromesso impossibile',
        instruction:
          'Approccio tradizionale forza scelta: Caricare tutta documentazione (esplosione context) O lavorare senza conoscenza (risultati scarsi). Deve esserci modo migliore...',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Pulisci Context & Introduci Skills',
        description: 'Riparti da zero con skills',
        instruction:
          'Usa "Reset Context" nel pannello Tattiche per cancellare tutto. Ora proveremo approccio Skills invece.',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Tier 1: Carica Solo Metadati Skills',
        description: 'Skills partono in modalità solo-metadati',
        instruction:
          'Clicca pannello Skills (tab ⚡ vicino a Documenti). Trova i 3 skills: "PDF Skill (Tier 1)", "Excel Skill (Tier 1)" e "Report Skill (Tier 1)". Aggiungi tutti e 3. Ognuno carica SOLO metadati (nome + descrizione) = 100 tokens ciascuno. Totale: 300 tokens! Guarda animazione sotto mostrare come skills caricano a livelli (premi Play ▶️, si fermerà dopo ogni skill). Controlla pannello Stato Context a sinistra per vederli apparire come "Tier 1: Metadati".',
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
        title: 'Aggiungi Documenti Attività',
        description: 'Aggiungi il lavoro effettivo',
        instruction:
          'Aggiungi "Foglio Dati Clienti" e "Documento PDF Sorgente" di nuovo. Totale: 25.300 tokens (300 skills + 25.000 documenti). Punteggio Focus: ~88 (Eccellente)! Nota differenza massiccia da approccio tradizionale.',
        completed: false,
        expectedMetrics: {
          totalTokens: { min: 24000, max: 26000 },
          focusScore: { min: 85, max: 95 },
        },
      },
      {
        id: 'step-10',
        title: 'Tier 2: Skill Attivato',
        description: 'Guarda caricamento progressivo',
        instruction:
          'Quando query menziona "Excel", l\'Excel-skill si attiva automaticamente, caricando istruzioni complete (4.8k tokens). Totale: 30.1k. Punteggio Focus: ~87 (Eccellente). Mantiene ancora performance eccellente! Animazione sotto mostra questa attivazione.',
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
        title: 'Tier 3: Accesso Risorse',
        description: 'On-demand senza penalità context',
        instruction:
          'L\'Excel-skill accede a 40k tokens di materiali riferimento (esempi formule, guide formattazione) via filesystem SENZA caricarli nel context. Acceduti: 40k. Context consumato: 0k aggiuntivi! Questa è la magia della divulgazione progressiva.',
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
        title: 'La Rivoluzione',
        description: 'Confronto fianco a fianco',
        instruction:
          'Confronta approcci:\n\n**Tradizionale:** 150k tokens iniziali, Focus: 51 (Discreto), Risposte confuse\n\n**Skills:** 30k tokens (80% riduzione!), Focus: 87 (Eccellente), Risposte veloci & accurate\n\n**Lezione Chiave:** Skills caricano conoscenza progressivamente (Metadati → Istruzioni → Risorse). Ottieni potere illimitato con penalità context minime. Questo cambia tutto!',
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
    title: 'Il Salvataggio Multi-Agent',
    description:
      'Impara come agenti specializzati comprimono context attraverso expertise, abilitando orchestratori a lavorare efficientemente.',
    difficulty: 'advanced',
    estimatedTime: 20,
    learningObjectives: [
      'Comprendere che tools occupano context (~200 tokens ciascuno)',
      'Vedere come context cresce dinamicamente durante esecuzione',
      'Imparare compressione attraverso specializzazione (input grande → output piccolo)',
      'Afferrare efficienza orchestratore (riceve solo output condensati)',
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
        title: 'Comprendi Overhead Tools',
        description: 'Impara che tools consumano context',
        instruction:
          'Vai al tab Tools. Nota: 32 tools disponibili. Ogni tool = 100-500 tokens. Caricare tutti 32 consumerebbe tokens significativi PRIMA di fare qualsiasi lavoro!',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Problema Singolo Agent',
        description: 'Visualizza sovraccarico singolo-agent',
        instruction:
          'Un singolo agent generale avrebbe bisogno di TUTTI i 32 tools + context grande durante esecuzione → 180K+ context picco → Punteggio focus scende sotto 35/100!',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Vai a Tab Agents',
        description: 'Accedi sistema multi-agent',
        instruction:
          'Clicca tab "Agents" (4° tab). Qui crei agenti specializzati.',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Crea Agent Ricerca',
        description: 'Primo agent specializzato',
        instruction:
          'Crea agent: Nome = "Specialista Ricerca", Specialità = Ricerca, Seleziona solo 8-10 tools rilevanti. Guarda context iniziale agent nella card. SUGGERIMENTO: Puoi creare anche solo UN agent - un Master Orchestrator coordinerà automaticamente!',
        completed: false,
      },
      {
        id: 'step-5',
        title: 'Crea Agent Dati (Opzionale)',
        description: 'Secondo agent specializzato',
        instruction:
          'Crea agent: Nome = "Analista Dati", Specialità = Dati, Seleziona 8-10 tools dati/analisi. Ogni agent rimane snello con toolset focalizzato. (Opzionale: Crea demo più completa)',
        completed: false,
      },
      {
        id: 'step-6',
        title: 'Crea Agent Sicurezza (Opzionale)',
        description: 'Terzo agent specializzato',
        instruction:
          'Crea agent: Nome = "Auditor Sicurezza", Specialità = Sicurezza, Seleziona 8-10 tools sicurezza. Nota come specializzazione mantiene context piccolo. (Opzionale)',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Esegui Sistema Multi-Agent',
        description: 'Esegui tutti gli agents',
        instruction:
          'Clicca "Esegui Sistema Multi-Agent". Il modal esecuzione si aprirà mostrando timeline progressiva. Usa Play ▶️ per avanzare automaticamente o Step ⏭️ per andare un\'azione alla volta!',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Osserva Crescita Context Dinamica',
        description: 'Vedi context costruirsi durante esecuzione',
        instruction:
          'Guarda ogni step apparire nella timeline! Ogni agent mostra: Iniziale 3.5k → Picco 50-70k tokens mentre leggono file, cercano, analizzano. Usa Pause ⏸️ per fermare ed esaminare qualsiasi step. Questa crescita dinamica è NORMALE e OK!',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'La Magia della Compressione',
        description: 'Insight chiave: Input grande → Output piccolo',
        instruction:
          'Ogni agent elabora 50-70k tokens ma produce solo 2.5k tokens! Rapporto compressione: ~95%. Questo è il potere della specializzazione.',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Efficienza Orchestratore',
        description: 'Vedi come orchestratore rimane snello',
        instruction:
          'Scrolla a sezione Orchestratore. Riceve solo output condensati da agenti specialisti (tokens totali piccoli). Punteggio focus: 95/100! NON legge MAI file originali.',
        completed: false,
      },
      {
        id: 'step-11',
        title: 'Confronta Approcci',
        description: 'Singolo vs Multi-Agent',
        instruction:
          'Rivedi card confronto: Singolo agent (180K context, focus < 35) vs Multi-agent (orchestratore rimane snello, focus 95+). Riduzione tokens massiccia!',
        completed: false,
      },
      {
        id: 'step-12',
        title: 'Punto Chiave',
        description: 'Perché funziona',
        instruction:
          'Agenti specializzati COMPRIMONO attraverso expertise. Ognuno sa cosa conta nel suo dominio. L\'orchestratore sintetizza insight condensati, non dati grezzi. Così i sistemi multi-agent scalano!',
        completed: false,
      },
    ],
  },

  // Scenario 5: Master Fix Challenge
  {
    id: 'master-challenge',
    title: 'Sfida Master Fix',
    description:
      'Applica tutte le tattiche apprese per risolvere scenario complesso fallente. Testa le tue abilità.',
    difficulty: 'advanced',
    estimatedTime: 20,
    learningObjectives: [
      'Applicare tattiche ottimizzazione multiple',
      'Diagnosticare problemi context complessi',
      'Raggiungere punteggio performance ottimale',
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
        title: 'Sistema Rotto',
        description: 'Analizza il problema',
        instruction:
          'Scenario: 190k tokens, 32 tools, doc poisoned presente, 60% contenuto irrilevante, qualità: 15.',
        completed: false,
      },
      {
        id: 'step-2',
        title: 'Identifica Tutti i Problemi',
        description: 'Elenca problemi trovati',
        instruction:
          'Trova: (1) Context poisoning, (2) Distrazione context, (3) Confusione tools, (4) Conflitto context.',
        completed: false,
      },
      {
        id: 'step-3',
        title: 'Tattica 1: Rimuovi Poison',
        description: 'Cancella contenuto poisoned',
        instruction:
          'Identifica e rimuovi documento poisoned. Avviso scompare. Qualità: 15→25.',
        completed: false,
      },
      {
        id: 'step-4',
        title: 'Tattica 2: Rimuovi Irrilevante',
        description: 'Rimuovi documenti irrilevanti',
        instruction:
          'Rimuovi 8 documenti irrilevanti. Tokens: 190k→110k. Rapporto rilevanza: 40%→75%. Qualità: 25→40.',
        completed: false,
      },
      {
        id: 'step-5',
        title: 'Tattica 3: Riduzione Tools',
        description: 'Riduci conteggio tools',
        instruction:
          'Mantieni solo 12 tools rilevanti. Tokens: 110k→95k. Punteggio focus: 35→60. Qualità: 40→55.',
        completed: false,
      },
      {
        id: 'step-6',
        title: 'Tattica 4: Abilita RAG',
        description: 'Attiva filtraggio RAG',
        instruction:
          'Abilita RAG per selezionare solo docs rilevanti per query. Tokens effettivi per query: 95k→30k. Qualità: 55→70.',
        completed: false,
      },
      {
        id: 'step-7',
        title: 'Tattica 5: Riassumi Cronologia',
        description: 'Comprimi conversazione',
        instruction:
          'Applica riassunto a cronologia. Tokens: 95k→80k. Qualità: 70→78.',
        completed: false,
      },
      {
        id: 'step-8',
        title: 'Tattica 6: Isolamento Context',
        description: 'Crea agenti specializzati',
        instruction:
          'Dividi in 2 agenti isolati per attività diverse. Context effettivo per agent: 40k. Qualità: 78→88.',
        completed: false,
      },
      {
        id: 'step-9',
        title: 'Controllo Finale',
        description: 'Rivedi tutte le metriche',
        instruction:
          'Tokens totali: 80k (erano 190k). Punteggio focus: 92 (era 25). Qualità: Eccellente (era Critico).',
        completed: false,
      },
      {
        id: 'step-10',
        title: 'Criteri Successo',
        description: 'Obiettivi raggiunti',
        instruction:
          'Obiettivo: Qualità >85, Tokens <100k, Focus >85. Effettivo: Qualità 88, Tokens 80k, Focus 92. SUCCESSO!',
        completed: false,
      },
      {
        id: 'step-11',
        title: 'Riepilogo Tattiche',
        description: 'Rivedi cosa è stato applicato',
        instruction:
          'Usato: Rimozione poison, riduzione, ottimizzazione tools, RAG, riassunto, isolamento. Tutte e 6 le tattiche!',
        completed: false,
      },
      {
        id: 'step-12',
        title: 'Certificato Master',
        description: 'Badge completamento',
        instruction:
          'Congratulazioni! Hai padroneggiato gestione context. Badge sbloccato: "Context Master".',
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
