# Quick Start Guide for Trainers

## 🚀 Get Running in 2 Minutes

### Step 1: Install & Run

```bash
cd contextapp
npm install
npm run dev
```

Open http://localhost:3000

### Step 2: Test the Application

1. **Homepage**: You should see 5 colorful scenario cards
2. **Click "Start Scenario"** on "Growing Context Monster"
3. **Simulator loads** with left sidebar, center visualizer, and right guide panel
4. **Add a document**: Click "Documents" → Click + on "Meeting Notes"
5. **Watch the magic**: Token counter increases, visualizer updates in real-time

### Step 3: Understand the Interface

**Top Bar**:
- Home button (left)
- Current scenario name (center)
- Token count (right)
- Clear/Reset buttons (far right)

**Left Sidebar**:
- Documents: Add pre-configured docs
- Tools: Add tools to context
- Tactics: Optimization strategies
- Scenarios: Switch between scenarios

**Center**:
- Context Visualizer (top) - Real-time metrics
- Main panel (bottom) - Interactive controls

**Right Panel** (when in scenario):
- Current step instruction
- Progress tracker

**Bottom Bar**:
- Version info and keyboard shortcuts

## 📚 Teaching Flow (30 Minute Demo)

### Intro (5 min)
1. Show homepage
2. Explain: "Context is AI's working memory"
3. Point out: "200k token limit is real constraint"
4. Click "Free Play Mode" to explore

### Free Exploration (10 min)
1. Add 2-3 small documents (watch tokens: ~4k)
2. Add 5 tools (watch tokens: ~6k)
3. Point out visualizer: Segmented bar shows breakdown
4. Add large document (watch tokens jump to 55k)
5. Show warning appears at 32k threshold
6. Click "Clear Context" to reset

### Guided Scenario (15 min)
1. Return to homepage
2. Start "Growing Context Monster"
3. Follow right panel instructions step-by-step
4. Add items progressively
5. Watch focus score drop
6. Apply summarization tactic (when available)
7. Show recovery in metrics

## 🎯 Key Metrics to Highlight

**Token Count**:
- 0-32k: Green (optimal)
- 32k-150k: Yellow (caution)
- 150k-180k: Amber (warning)
- 180k+: Red (critical)

**Focus Score**:
- 80-100: Excellent
- 60-80: Good
- 40-60: Fair
- 20-40: Poor
- 0-20: Critical

**Relevance Ratio**:
- >80%: Optimal
- 70-80%: Acceptable
- 50-70%: Needs improvement
- <50%: Critical distraction

## ⚡ Quick Troubleshooting

**Port 3000 already in use:**
```bash
npm run dev -- -p 3001
```

**Build errors:**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

**Slow performance:**
- This is intentional! It demonstrates degradation
- With 100+ documents, you'll feel the lag

**Scenario not loading:**
- Click "Home" button
- Try scenario again
- If persistent, click "Reset All"

## 💡 Pro Tips

1. **Use projector mode**: Dark theme is default (better for projection)
2. **Encourage experimentation**: Students can't break anything
3. **Show warnings in real-time**: Point them out as they appear
4. **Compare scenarios**: "Notice how Scenario 1 used this, Scenario 4 needs that"
5. **Live metrics**: Keep Context Visualizer visible at all times

## 🎨 Customization for Your Class

**Add company-specific documents**:
Edit `/lib/scenario-data.ts` → DOCUMENT_TEMPLATES

**Create custom scenario**:
Edit `/lib/scenario-data.ts` → TRAINING_SCENARIOS

**Adjust token limits**:
Edit `/lib/types.ts` → TOKEN_LIMITS

**Change theme**:
Edit `/app/layout.tsx` → className="dark" (remove for light)

## 📊 Assessment Ideas

**Beginner Check**:
- Can they explain what tokens are?
- Do they understand the 200k limit?
- Can they identify when context is "too big"?

**Intermediate Check**:
- Can they name 3 failure modes?
- Do they know optimal tool range (5-15)?
- Can they apply 2+ optimization tactics?

**Advanced Check**:
- Can they diagnose complex failing scenario?
- Do they understand when to use isolation?
- Can they achieve score >85 on Master Challenge?

## 🤝 Support

Built for Claude Code Workshop.
Questions? Check the full README.md

**Have a great training session!**
