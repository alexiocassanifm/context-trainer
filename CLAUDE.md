# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Context Trainer is an **educational simulator** for teaching AI context management concepts to non-technical professionals. It's built for classroom training on Claude Code and agent systems. The application is a Next.js 14+ web app that simulates how AI context works, demonstrates failure modes, and teaches optimization strategies.

**Key Principle**: This is a **simulation** - no real AI calls are made. Everything is calculated client-side to provide instant, deterministic feedback for educational purposes.

## Development Commands

```bash
# Development
npm run dev          # Start dev server (usually on port 3000, falls back to 3001)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run Next.js linter

# Quick test after changes
npm run build        # Verify build succeeds with no errors
```

## Architecture Overview

### State Management (Zustand)

The application uses **Zustand** for centralized state management in `store/simulator-store.ts`. This is the single source of truth for:

- **Context items** (documents, tools, agent outputs)
- **Active scenario** and current step
- **Performance metrics** (calculated in real-time)
- All CRUD operations for context, agents, and scenarios

**Key pattern**: State updates trigger automatic metric recalculation via `calculatePerformanceMetrics()` from `lib/context-calculator.ts`.

### Core Data Flow

```
User Action (e.g., add document)
  ↓
Simulator Store action (addContextItem)
  ↓
State update + Metric recalculation
  ↓
UI re-renders with new metrics
```

### Simulation Engine (`lib/`)

The `lib/` directory contains the core simulation logic:

- **`types.ts`**: TypeScript definitions for all domain objects (ContextItem, Scenario, Tool, Agent)
- **`context-calculator.ts`**: Calculates performance metrics (focus score, relevance ratio, warnings)
- **`simulator-engine.ts`**: Factory functions for creating context items and agents
- **`scenario-data.ts`**: Configuration for 5 pre-built training scenarios + document templates
- **`tool-library.ts`**: 50+ realistic tool definitions across 6 categories

### Scenario System

Scenarios are **step-by-step guided experiences** defined in `lib/scenario-data.ts`. Each scenario has:

- **Learning objectives**: What concepts to teach
- **Steps**: Array of instructions shown in the right panel
- **Failure mode**: Which of the 4 context failures to demonstrate (poisoning, distraction, confusion, clash)
- **Initial state**: Optional pre-loaded context

**Loading a scenario**: Calls `loadScenario()` from the store, which resets context and sets the active scenario. Step progression is tracked via `currentStep` index.

### UI Components

- **`app/page.tsx`**: Homepage with scenario cards
- **`app/simulator/page.tsx`**: Main simulator interface with 4 panels (Documents, Tools, Tactics, Scenarios)
- **`components/context-visualizer.tsx`**: Real-time token counter and metrics display
- **`components/ui/`**: shadcn/ui components (Button, Card, Badge, etc.)

### Interactive Tactics

The Tactics panel implements 4 optimization strategies:

1. **RAG Filtering**: Removes items marked `relevant: false`
2. **Context Compact**: Reduces all documents by 70% (simulates summarization)
3. **Tool Pruning**: Keeps only first 15 tools (optimal range)
4. **Context Reset**: Clears all context items

## Key Concepts for Development

### Token Simulation

Tokens are **simulated integers** assigned to each context item:
- Small documents: ~1,000-1,500 tokens
- Medium documents: ~10,000-12,000 tokens
- Large documents: ~45,000-60,000 tokens
- Tools: ~100-500 tokens each

**Threshold warnings** trigger at:
- 32k tokens: First degradation warning
- 150k tokens: Approaching limit warning
- 180k tokens: Critical warning

### Performance Metrics

Calculated in `context-calculator.ts`:

- **Focus Score (0-100)**: Decreases with token count and tool count
- **Relevance Ratio**: Percentage of relevant vs total tokens
- **Warnings**: Array of context issues (size, tool overload, etc.)

Formula approximations:
```typescript
focusScore = 100 - (tokenPenalty + toolPenalty + irrelevancePenalty)
relevanceRatio = (relevantTokens / totalTokens) * 100
```

### Document Relevance System

Each document/tool has a `relevant` boolean flag:
- `relevant: true` → Contributes positively to metrics
- `relevant: false` → Degrades metrics, shows "Irrelevant" badge

This simulates RAG (Retrieval-Augmented Generation) filtering concepts.

## Common Modification Patterns

### Adding a New Scenario

1. Define scenario object in `lib/scenario-data.ts`:
```typescript
{
  id: 'unique-id',
  title: 'Scenario Name',
  description: 'Brief description',
  difficulty: 'beginner' | 'intermediate' | 'advanced',
  estimatedTime: 15, // minutes
  learningObjectives: ['Objective 1', 'Objective 2'],
  steps: [
    {
      id: 'step-1',
      title: 'Step Title',
      description: 'What this step teaches',
      instruction: 'What the user should do',
      completed: false,
    },
    // ... more steps
  ],
  failureMode: 'distraction', // optional
}
```

2. Add to `TRAINING_SCENARIOS` array
3. Scenario automatically appears in Scenarios panel

### Adding New Documents/Tools

**Documents**: Add to `DOCUMENT_TEMPLATES` in `lib/scenario-data.ts`
**Tools**: Add to `TOOL_LIBRARY` in `lib/tool-library.ts`

Both use the same pattern:
```typescript
{
  id: 'unique-id',
  name: 'Display Name',
  tokens: 5000,
  relevant: true, // or false for irrelevant items
  description: 'What this represents',
  // Tools also have: category: 'search' | 'file' | 'database' | 'api' | 'utility' | 'analysis'
}
```

### Modifying Tactics Logic

Tactics are implemented as handlers in `app/simulator/page.tsx`:

- `handleRAGFiltering()`: Filter logic
- `handleContextCompact()`: Compression logic
- `handleToolPruning()`: Tool reduction logic
- `handleContextReset()`: Clear logic

Each should:
1. Manipulate context items via store actions
2. Call `showToast()` with feedback message
3. Respect disabled state based on context

### Customizing Metrics

Modify `calculatePerformanceMetrics()` in `lib/context-calculator.ts`. This function receives `contextItems[]` and returns:

```typescript
{
  totalTokens: number,
  relevantTokens: number,
  irrelevantTokens: number,
  relevanceRatio: number,
  toolCount: number,
  optimalToolRange: [number, number],
  focusScore: number,
  overallScore: number,
  warnings: string[],
}
```

## Educational Design Principles

1. **Immediate feedback**: All changes reflect instantly in metrics
2. **Safe sandbox**: No permanent state, reset button always available
3. **Progressive disclosure**: Scenarios increase in complexity
4. **Visual emphasis**: Color-coded warnings (green → yellow → amber → red)
5. **Conceptual accuracy over technical precision**: Simplified simulation that teaches correct mental models

## UI Patterns

### Modal System

Help modal (`?` key or footer button) shows:
- Current scenario details
- Interface guide
- Key concepts
- Keyboard shortcuts

Triggered via `showHelp` state, rendered with Framer Motion animations.

### Toast Notifications

Toast system (`toast` state + `showToast()` helper):
- Auto-dismiss after 3 seconds
- Green for success, blue for info
- Positioned bottom-right

### Step Navigation

Right panel shows:
- Current step instruction (blue card)
- "Complete & Next" / "Complete" button
- "Back" button (if not first step)
- Progress list (all steps with status badges)

## Notes for AI Assistants

- This is a **teaching tool**, not a production AI system - prioritize clarity and visual feedback
- **Token values are arbitrary** - they just need to demonstrate scaling and thresholds
- **Metrics formulas** can be adjusted for better pedagogical impact
- When adding features, consider: "Will this help students understand context management better?"
- The target audience is **non-technical professionals** - keep UX intuitive
