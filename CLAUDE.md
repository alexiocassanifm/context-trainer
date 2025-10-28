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

## Technology Stack

**Core Framework:**
- **Next.js 14.2+** with App Router (file-based routing)
- **React 18.3+** with Server Components + Client Components pattern
- **TypeScript 5.3+** with strict mode enabled

**UI & Styling:**
- **Tailwind CSS 3.4** with custom dark theme (default dark mode)
- **shadcn/ui** components built on Radix UI primitives
- **Framer Motion 11** for animations (modals, transitions, toasts)
- **Lucide React** for icons

**Specialized Libraries:**
- **React Flow 11** for agent orchestration visualizations
- **Recharts 2** for performance metrics charting
- **Zustand 4.5** for global state management

**Utilities:**
- **class-variance-authority (CVA)** for component variant styling
- **clsx + tailwind-merge** combined as `cn()` utility function

## Project Structure

```
contextapp/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with dark mode, Inter font
│   ├── page.tsx                 # Homepage with scenario selection
│   └── simulator/
│       └── page.tsx             # Main simulator interface
├── components/
│   ├── ui/                      # shadcn/ui base components
│   ├── agent-system/            # Multi-agent simulation components
│   │   ├── AgentCard.tsx        # Individual agent display
│   │   ├── AgentConfigPanel.tsx # Agent creation/configuration
│   │   └── ExecutionModal.tsx   # Multi-agent execution visualization
│   ├── context-visualizer.tsx   # Token counter and metrics display
│   ├── query-simulator.tsx      # Interactive query simulation
│   ├── error-chain-visualizer.tsx # Error propagation visualization
│   └── metrics-checkpoint.tsx   # Scenario step metrics tracking
├── lib/                          # Core simulation logic
│   ├── types.ts                 # TypeScript type definitions
│   ├── context-calculator.ts    # Metrics calculation functions
│   ├── simulator-engine.ts      # Agent execution simulation
│   ├── agent-simulator.ts       # Multi-agent orchestration engine
│   ├── scenario-data.ts         # Scenario and document templates
│   ├── tool-library.ts          # 50+ tool definitions
│   ├── action-library.ts        # Agent action definitions & specialties
│   └── utils.ts                 # Utility functions
├── store/
│   └── simulator-store.ts       # Zustand store (single source of truth)
└── public/                       # Static assets
```

## Architecture Overview

### Import Path Pattern

The project uses TypeScript path aliasing configured in `tsconfig.json`:

```typescript
// All imports use @ alias - no relative paths
import { Button } from '@/components/ui/button';
import { useSimulatorStore } from '@/store/simulator-store';
import { calculatePerformanceMetrics } from '@/lib/context-calculator';
import { TOOL_LIBRARY } from '@/lib/tool-library';
```

This eliminates relative path chains (`../../../lib/utils`) and makes refactoring easier.

### Client vs Server Components

All interactive components require the `'use client'` directive (Next.js 14 requirement):

```typescript
'use client';  // Must be first line in file

// Required for:
// - useState, useEffect, other hooks
// - Event handlers (onClick, onChange)
// - Zustand store hooks
// - Browser APIs (window, localStorage)
// - Framer Motion animations
```

**Client components**: All files in `app/` and `components/` directories
**Server components**: `app/layout.tsx` only (for metadata and font loading)

### State Management (Zustand)

The application uses **Zustand** for centralized state management in `store/simulator-store.ts`. This is the single source of truth for:

- **Context items** (documents, tools, agent outputs)
- **Active scenario** and current step
- **Performance metrics** (calculated in real-time)
- All CRUD operations for context, agents, and scenarios

**Key pattern**: State updates trigger automatic metric recalculation via `calculatePerformanceMetrics()` from `lib/context-calculator.ts`.

**Store integration pattern:**
```typescript
const Component = () => {
  const { state, action } = useSimulatorStore();
  // Component logic
};
```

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

- **`types.ts`**: TypeScript definitions for all domain objects (ContextItem, Scenario, Tool, Agent, MultiAgent)
  - Key constants: `TOKEN_LIMITS`, `OPTIMAL_TOOL_RANGE`, `CONTEXT_DEGRADATION_THRESHOLD`
  - Types: `ContextItemType`, `FailureMode`, `PerformanceMetrics`, `AgentExecution`
- **`context-calculator.ts`**: Calculates performance metrics (focus score, relevance ratio, warnings)
- **`simulator-engine.ts`**: Factory functions for creating context items and agents
- **`agent-simulator.ts`**: Multi-agent orchestration engine (new feature)
  - `simulateAgentExecution()`: Runs individual specialist agent
  - `simulateOrchestrator()`: Synthesizes multiple agent outputs
  - `executeMultiAgentSystem()`: Full multi-agent workflow with comparison metrics
- **`scenario-data.ts`**: Configuration for 5 pre-built training scenarios + document templates
- **`tool-library.ts`**: 50+ realistic tool definitions across 6 categories
- **`action-library.ts`**: Agent action definitions mapped to 6 specialties (research, data, security, performance, documentation, quality)
- **`utils.ts`**: Common utilities used throughout the app:
  - `cn()`: Tailwind class merging (clsx + tailwind-merge)
  - `formatNumber()`: Format large numbers (1000 → "1.0K")
  - `generateId()`: Unique timestamp-based IDs
  - `calculatePercentage()`: Rounded percentage calculations
  - `getTokenColorClass()`, `getPerformanceColor()`: UI color utilities

### Scenario System

Scenarios are **step-by-step guided experiences** defined in `lib/scenario-data.ts`. Each scenario has:

- **Learning objectives**: What concepts to teach
- **Steps**: Array of instructions shown in the right panel
- **Failure mode**: Which of the 4 context failures to demonstrate (poisoning, distraction, confusion, clash)
- **Initial state**: Optional pre-loaded context

**Loading a scenario**: Calls `loadScenario()` from the store, which resets context and sets the active scenario. Step progression is tracked via `currentStep` index.

### UI Components

**Page Components:**
- **`app/page.tsx`**: Homepage with scenario cards
- **`app/simulator/page.tsx`**: Main simulator interface with 4 panels (Documents, Tools, Tactics, Scenarios)

**Feature Components:**
- **`components/context-visualizer.tsx`**: Real-time token counter and metrics display
- **`components/query-simulator.tsx`**: Interactive query execution visualization (shows context impact)
- **`components/error-chain-visualizer.tsx`**: Cascading error propagation visualization (for "Poisoned Goal" scenario)
- **`components/metrics-checkpoint.tsx`**: Before/after metrics comparison for scenario steps

**Multi-Agent System Components:**
- **`components/agent-system/AgentCard.tsx`**: Individual agent display with specialty badges
- **`components/agent-system/AgentConfigPanel.tsx`**: Create/configure specialist agents
- **`components/agent-system/ExecutionModal.tsx`**: Full-screen multi-agent execution visualization with timeline

**Base UI Components** (`components/ui/`):
- shadcn/ui components built on Radix UI primitives
- All use `forwardRef` for ref forwarding
- CVA (class-variance-authority) for variant management
- Props extend native HTML element props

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

## Styling System

### Dark Mode by Default

The application uses dark mode as the default theme:

```typescript
// app/layout.tsx
<html lang="en" className="dark">
```

### CSS Variables & Theming

Theme colors are defined as HSL CSS variables in `app/globals.css`:
- Both `:root` (light) and `.dark` themes configured
- Tailwind extends theme with these CSS variables
- Supports consistent color system across all components

### Custom Utility Classes

```css
/* Token visualization colors */
.token-bar-system { @apply bg-blue-500; }
.token-bar-document { @apply bg-green-500; }
.token-bar-tool { @apply bg-yellow-500; }
.token-bar-history { @apply bg-purple-500; }
.token-bar-agent { @apply bg-orange-500; }

/* Custom animations */
.pulse-warning { animation: pulse-warning 2s infinite; }
.slide-in-right { animation: slide-in-right 0.3s ease-out; }
.grow-bar { animation: grow-bar 0.5s ease-out; }
```

### Component Styling Pattern

All UI components use class-variance-authority (CVA) for variant management:

```typescript
const buttonVariants = cva(
  "base-classes",
  {
    variants: {
      variant: { default, destructive, outline, secondary, ghost, link },
      size: { default, sm, lg, icon },
    }
  }
);
```

Combined with `cn()` utility for className merging:

```typescript
<div className={cn("base-class", isActive && "active", className)} />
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

## Configuration Files

### Next.js (`next.config.js`)
```javascript
module.exports = {
  reactStrictMode: true,  // Enables strict mode for development warnings
}
```

### TypeScript (`tsconfig.json`)
- Target: ES2020
- Strict mode enabled
- Path alias: `@/*` maps to `./*`
- Next.js plugin for automatic type generation

### Tailwind (`tailwind.config.ts`)
- Dark mode strategy: `class` (controlled via className)
- Content paths: `app/`, `components/`, `pages/`, `src/`
- Extended theme with shadcn/ui color system
- Custom animations via `tailwindcss-animate` plugin

### PostCSS (`postcss.config.js`)
- Tailwind CSS processing
- Autoprefixer for browser compatibility

## Naming Conventions

**Files:**
- Components: PascalCase (`AgentCard.tsx`, `QuerySimulator.tsx`)
- Utilities/logic: kebab-case (`context-calculator.ts`, `simulator-engine.ts`)
- Store: kebab-case (`simulator-store.ts`)

**Functions:**
- Handlers: `handle` prefix (`handleAddDocument`, `handleRAGFiltering`)
- Utilities: camelCase (`formatNumber`, `generateId`)
- Calculators: `calculate` prefix (`calculatePerformanceMetrics`)
- Creators: `create` prefix (`createDocument`, `createAgent`)

**Components:**
- PascalCase for all React components
- Descriptive names (avoid abbreviations)

## Performance Notes

**No real API calls:**
- All simulations are synchronous calculations
- Delays use `setTimeout` for educational pacing only
- No network requests, no loading states
- No environment variables required

**State optimization:**
- Zustand provides efficient re-renders via subscription
- State updates trigger automatic metric recalculation
- Component-level state for UI-only interactions (hover, open/close)
- No memoization needed (calculations are fast)

**Deployment:**
- Optimized for Vercel (Next.js creators)
- Fully static-capable (no backend required)
- All data is client-side simulation

## Notes for AI Assistants

- This is a **teaching tool**, not a production AI system - prioritize clarity and visual feedback
- **Token values are arbitrary** - they just need to demonstrate scaling and thresholds
- **Metrics formulas** can be adjusted for better pedagogical impact
- When adding features, consider: "Will this help students understand context management better?"
- The target audience is **non-technical professionals** - keep UX intuitive
- All interactive components must have `'use client'` directive
- Use `@/` import paths consistently (no relative paths)
- Follow the CVA + `cn()` pattern for component styling
- Maintain dark mode as default theme
