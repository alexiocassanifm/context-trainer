# Context Trainer - AI Context Management Simulator

An interactive educational simulator for teaching AI context management concepts to non-technical professionals. Built for classroom training on Claude Code and agent systems.

![Context Trainer](https://img.shields.io/badge/version-1.0.0-blue) ![Next.js](https://img.shields.io/badge/Next.js-14+-black) ![License](https://img.shields.io/badge/license-MIT-green)

## Overview

Context Trainer is a hands-on learning tool that makes abstract AI concepts tangible through interactive visualizations and simulations. It demonstrates how context works in AI systems, common failure patterns, and proven optimization strategies.

### Key Features

- **Real-time Token Visualization**: See context grow and understand token limits
- **Interactive Simulations**: Add documents, tools, and agents to experience context dynamics
- **Failure Mode Demonstrations**: Experience poisoning, distraction, confusion, and clash
- **Solution Tactics Playground**: Learn RAG, pruning, isolation, and summarization
- **5 Pre-built Scenarios**: Guided learning paths from beginner to advanced
- **Performance Metrics**: Real-time feedback on context quality and optimization

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or navigate to the project directory
cd contextapp

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Deployment

Deploy to Vercel with one click:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## For Trainers: Usage Guide

### Session Structure

**Recommended Flow (90-120 minutes):**

1. **Introduction (10 min)**: Homepage tour, explain core concepts
2. **Free Exploration (15 min)**: Let students add documents/tools to see token growth
3. **Scenario 1 (10 min)**: "Growing Context Monster" - understand limits
4. **Scenario 2 (10 min)**: "Poisoned Goal" - error propagation
5. **Break (5 min)**
6. **Scenario 3 (15 min)**: "Tool Overload Crisis" - focus importance
7. **Scenario 4 (20 min)**: "Multi-Agent Rescue" - isolation benefits
8. **Scenario 5 (25 min)**: "Master Fix Challenge" - apply all tactics
9. **Q&A and Discussion (15 min)**

### Teaching Tips

#### Homepage - Setting the Stage

**Key Points to Emphasize:**
- Context is like "working memory" for AI
- Token limits are real constraints (200k max)
- Quality matters more than quantity
- Different strategies for different situations

**Demo Tip**: Open DevTools Network tab to show this is a simulation (no external API calls). This helps students understand it's a safe sandbox.

#### Scenario 1: Growing Context Monster

**Learning Goals:**
- Understand token counting
- Recognize degradation thresholds (32k, 150k, 180k)
- Experience performance drop

**Trainer Actions:**
1. Start with empty context
2. Add items progressively while narrating token counts
3. Point out warnings as they appear
4. Show metrics panel - focus on "Focus Score" drop
5. Apply summarization tactic - watch recovery

**Common Questions:**
- Q: "Why 32k specifically?"
  - A: Research shows attention degradation begins around this point
- Q: "Can't we just increase the limit?"
  - A: Limits are hardware/cost constraints, optimization is key

#### Scenario 2: Poisoned Goal

**Learning Goals:**
- Understand context persistence
- See error propagation
- Learn when to reset

**Trainer Actions:**
1. Load clean context
2. Add poisoned document (marked with warning badge)
3. Simulate multiple queries - show compounding errors
4. Try adding correct info - show it doesn't fix the problem
5. Apply context reset - demonstrate clean slate effect

**Real-World Connection**: This is like starting a project with wrong requirements - every subsequent decision is based on that error.

#### Scenario 3: Tool Overload Crisis

**Learning Goals:**
- Optimal tool range (5-15)
- Tool selection strategy
- Focus score importance

**Trainer Actions:**
1. Load all 50 tools - show token cost (15k+)
2. Add task documents
3. Show focus score drop (45-55 range)
4. Use tool pruning slider - demonstrate improvement
5. Compare side-by-side: 50 tools vs 10 tools

**Analogy**: "It's like bringing your entire toolbox to hang a picture. You only need a hammer and level, the rest is distraction."

#### Scenario 4: Multi-Agent Rescue

**Learning Goals:**
- Context isolation benefits
- Multi-agent coordination
- When to split tasks

**Trainer Actions:**
1. Show single agent with all documents (180k tokens)
2. Point out conflicting information
3. Create 3 specialized agents with isolated contexts
4. Show total tokens same but per-agent much lower
5. Explain parallel execution advantage

**Key Insight**: "Specialization reduces confusion. Each agent has focused context for its specific task."

#### Scenario 5: Master Fix Challenge

**Learning Goals:**
- Diagnose complex issues
- Apply multiple tactics
- Achieve optimization goals

**Trainer Actions:**
1. Present broken scenario (190k tokens, score 15)
2. Guide students to identify all 4 failure modes
3. Apply tactics one by one, showing incremental improvement
4. Celebrate achieving target: <100k tokens, score >85

**Challenge Variation**: Give students 10 minutes to optimize without guidance, then compare approaches.

### Educational Objectives Map

| Scenario | Failure Mode | Solution Tactic | Difficulty | Time |
|----------|--------------|-----------------|------------|------|
| Growing Monster | Distraction | Summarization, Pruning | Beginner | 10 min |
| Poisoned Goal | Poisoning | Context Reset | Beginner | 8 min |
| Tool Overload | Confusion | Tool Pruning | Intermediate | 12 min |
| Multi-Agent Rescue | Clash | Context Isolation | Intermediate | 15 min |
| Master Challenge | All Four | All Six | Advanced | 20 min |

### Customizing Scenarios

Scenarios are defined in `/lib/scenario-data.ts`. You can:

**Add New Scenarios:**
```typescript
{
  id: 'my-scenario',
  title: 'My Custom Scenario',
  description: 'Learn something specific',
  difficulty: 'beginner',
  estimatedTime: 15,
  learningObjectives: ['Objective 1', 'Objective 2'],
  steps: [
    {
      id: 'step-1',
      title: 'First Step',
      instruction: 'Do this first...',
      completed: false,
    },
    // ... more steps
  ],
}
```

**Modify Document Templates:**
```typescript
// In /lib/scenario-data.ts
{
  id: 'my-doc',
  name: 'My Document',
  tokens: 5000,
  relevant: true,
}
```

**Add New Tools:**
```typescript
// In /lib/tool-library.ts
createTool('my_tool', 'Description of tool', 'category')
```

### Keyboard Shortcuts (In Development)

- `ESC`: Exit current scenario
- `?`: Show help overlay
- `Arrow Keys`: Navigate scenario steps
- `R`: Reset context
- `C`: Clear context

## Architecture

### Tech Stack

- **Framework**: Next.js 14+ with App Router
- **UI**: Tailwind CSS + shadcn/ui components
- **Animations**: Framer Motion
- **State**: Zustand
- **Charts**: Recharts (for token visualization)
- **Icons**: Lucide React

### Project Structure

```
contextapp/
├── app/
│   ├── page.tsx                 # Homepage with scenario selector
│   ├── simulator/
│   │   └── page.tsx             # Main simulator interface
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles with animations
├── components/
│   ├── context-visualizer.tsx   # Token meter and breakdown
│   └── ui/                      # shadcn components
├── lib/
│   ├── types.ts                 # TypeScript definitions
│   ├── context-calculator.ts    # Token counting and metrics
│   ├── simulator-engine.ts      # Core simulation logic
│   ├── scenario-data.ts         # Pre-built scenarios
│   ├── tool-library.ts          # Available tools
│   └── utils.ts                 # Helper functions
├── store/
│   └── simulator-store.ts       # Zustand state management
└── public/                      # Static assets
```

### Key Concepts

#### Context Items

Every piece of information has a token cost:
- System instructions: 1,000-5,000 tokens
- Documents: 1,000-60,000 tokens each
- Tool definitions: 100-500 tokens each
- Conversation history: 200-1,000 tokens per exchange
- Agent outputs: 500-2,000 tokens each

#### Performance Metrics

**Focus Score (0-100)**:
- Tool count penalty: Outside 5-15 range
- Relevance penalty: <80% relevant content
- Size penalty: >32k tokens

**Relevance Ratio**:
- Percentage of relevant vs irrelevant tokens
- Target: >70%

**Overall Score**:
- Combines focus, relevance, size
- Penalized by poisoning, excessive size
- Target: >80 for "Excellent"

#### Simulation Accuracy

This is an educational tool, not a perfect model of real AI systems. It:
- Simplifies token counting (reality is more complex)
- Uses heuristics for performance degradation
- Simulates agent execution (doesn't actually run LLMs)

Conceptual accuracy is prioritized over technical precision for learning purposes.

## Common Issues

### Build Errors

**Issue**: `Module not found` errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Issue**: TypeScript errors
```bash
# Check TypeScript version
npm list typescript
# Should be 5.3+
```

### Runtime Issues

**Issue**: Hydration errors
- Cause: Usually from animations or client-side only features
- Fix: Ensure 'use client' directive on interactive components

**Issue**: Slow performance with many items
- Expected: This is intentional to demonstrate performance degradation
- Not a bug: It's teaching students about context limits

## Future Enhancements

Potential additions for future versions:

- [ ] Agent hierarchy tree visualization (React Flow)
- [ ] RAG simulation with actual document retrieval
- [ ] Export/import scenarios as JSON
- [ ] Progress tracking and completion certificates
- [ ] Multiplayer mode for classroom competition
- [ ] Integration with real Claude API (optional advanced mode)
- [ ] More failure mode demonstrations
- [ ] Video tutorials embedded in scenarios
- [ ] Accessibility improvements (screen reader support)
- [ ] Mobile-responsive optimizations

## Contributing

This is an educational tool. Contributions welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

**Priority Areas**:
- Additional training scenarios
- Improved visualizations
- Better mobile experience
- Accessibility enhancements

## License

MIT License - Free to use for educational purposes

## Support

For questions or issues:
- Open a GitHub issue
- Email: training@yourorganization.com
- Documentation: /docs folder (if added)

## Credits

Built for Claude Code Workshop training program.

**Technologies**:
- Next.js by Vercel
- Tailwind CSS
- shadcn/ui components
- Framer Motion
- Zustand by Poimandres

---

**Happy Training!** Make AI context concepts clear, tangible, and fun to learn.
