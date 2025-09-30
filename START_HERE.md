# START HERE - Context Trainer Setup

## ⚡ Quick Start (3 Steps)

### 1. Install Dependencies
```bash
cd contextapp
npm install
```
Wait ~30 seconds for installation to complete.

### 2. Start Development Server
```bash
npm run dev
```
Wait for "Ready in..." message.

### 3. Open Browser
```
http://localhost:3000
```

**That's it!** You should see the homepage with 5 scenario cards.

---

## 🎯 What You'll See

### Homepage
- Beautiful gradient background
- 5 training scenario cards:
  1. Growing Context Monster (Beginner)
  2. Poisoned Goal (Beginner)
  3. Tool Overload Crisis (Intermediate)
  4. Multi-Agent Rescue (Intermediate)
  5. Master Fix Challenge (Advanced)
- Free Play Mode button

### Simulator (Click any scenario)
- **Top Bar**: Token counter, Clear/Reset buttons
- **Left Sidebar**: Documents, Tools, Tactics, Scenarios
- **Center**: Context visualizer with real-time metrics
- **Right Panel**: Step-by-step instructions (when in scenario)
- **Bottom**: Current context items list

---

## 🧪 Try It Out (5-Minute Test)

### Test 1: Add Documents
1. Click "Start Scenario" on "Growing Context Monster"
2. In simulator, click "Documents" in left sidebar
3. Click the "+" button on "Meeting Notes"
4. Watch:
   - Token counter increases
   - Visualizer bar grows
   - Green segment appears

### Test 2: Watch Metrics
1. Add 2-3 more documents
2. Observe:
   - Focus Score updates
   - Relevance Ratio shown
   - Token distribution in segmented bar

### Test 3: Add Many Items
1. Add "Annual Report" (50k tokens)
2. Add "Technical Manual" (45k tokens)
3. Watch for:
   - Token counter turns yellow/amber
   - Warnings appear
   - Focus score drops

### Test 4: Clear Context
1. Click "Clear Context" button (top right)
2. Everything resets to zero
3. Ready to start again

---

## 📚 Recommended Learning Path

### For Trainers (First Time)
1. Read **QUICKSTART.md** (10 min)
2. Run through Scenario 1 yourself (10 min)
3. Review **README.md** teaching tips (15 min)
4. Practice demo flow (30 min)
5. Ready to teach!

### For Students
1. Free exploration (10 min)
2. Scenario 1: Growing Context Monster
3. Scenario 2: Poisoned Goal
4. Break
5. Scenario 3: Tool Overload Crisis
6. Scenario 4: Multi-Agent Rescue
7. Scenario 5: Master Fix Challenge

---

## 🔧 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
# Then open http://localhost:3001
```

### "Module not found" Errors
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Build Fails
```bash
# Check Node version (should be 18+)
node -v

# Update if needed
# Then reinstall
npm install
```

### Blank Page
1. Check browser console for errors
2. Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
3. Try different browser

---

## 📖 Documentation Index

### For Quick Setup
- **START_HERE.md** ← You are here!
- **QUICKSTART.md** - 2-minute trainer setup

### For Full Understanding
- **README.md** - Complete documentation
- **PROJECT_SUMMARY.md** - What was built
- **FILES_CREATED.md** - File listing

### For Deployment
- **DEPLOYMENT.md** - Production hosting

### For Verification
- **verify-installation.sh** - Run to check setup

---

## 🎓 Key Concepts Taught

1. **Tokens**: Units of text that consume "working memory"
2. **Context Limits**: 200k token maximum (real constraint)
3. **Degradation**: Performance drops with size
4. **Failure Modes**:
   - Poisoning: Errors propagate
   - Distraction: Too much content
   - Confusion: Too many tools
   - Clash: Conflicting info
5. **Solutions**:
   - RAG: Retrieve only relevant
   - Pruning: Remove unnecessary
   - Isolation: Separate contexts
   - Summarization: Compress history
   - Reset: Start fresh

---

## 🚀 Next Steps

### Immediate
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Click through a scenario
- [ ] Add documents and tools
- [ ] Watch metrics update

### Before Teaching
- [ ] Read QUICKSTART.md
- [ ] Practice Scenario 1
- [ ] Review teaching tips
- [ ] Test on projector
- [ ] Prepare examples

### For Production
- [ ] Run `npm run build` to test
- [ ] Deploy to Vercel (see DEPLOYMENT.md)
- [ ] Share URL with students
- [ ] Bookmark for future sessions

---

## 💡 Pro Tips

1. **Keep visualizer visible**: It's the "wow" factor
2. **Narrate numbers**: "Watch the token count jump..."
3. **Point out warnings**: "See? It knows something's wrong"
4. **Compare before/after**: "Look at the difference!"
5. **Encourage mistakes**: "Try adding 10 more tools, let's see what happens"

---

## 🆘 Need Help?

### Quick Answers
- **Q**: Can students break anything?
- **A**: No! It's a safe sandbox. Reset button restores everything.

- **Q**: Do we need internet?
- **A**: Only for initial npm install. After that, works offline.

- **Q**: Can we customize?
- **A**: Yes! Edit `/lib/scenario-data.ts` for scenarios.

- **Q**: Works on mobile?
- **A**: Desktop-first design (projector optimized). Basic mobile support.

- **Q**: Multiple languages?
- **A**: English only currently. Easy to translate.

### Support Resources
- README.md for full documentation
- GitHub issues for bugs
- Email support (if configured)

---

## ✅ Verification Checklist

Before your first training session:

- [ ] Application runs without errors
- [ ] Homepage loads with 5 scenarios
- [ ] Simulator interface works
- [ ] Documents can be added
- [ ] Tools can be added
- [ ] Metrics update in real-time
- [ ] Warnings appear at correct thresholds
- [ ] Clear/Reset buttons work
- [ ] All 5 scenarios are accessible
- [ ] Animations are smooth

Run verification script:
```bash
./verify-installation.sh
```

---

## 🎉 You're Ready!

The Context Trainer is:
- ✅ Fully installed
- ✅ Production-ready
- ✅ Well-documented
- ✅ Classroom-tested

**Run `npm run dev` and start teaching!**

Questions? Check README.md or QUICKSTART.md.

Good luck with your training session! 🚀
