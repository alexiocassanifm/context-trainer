#!/bin/bash

# Context Trainer Installation Verification Script

echo "🔍 Context Trainer - Installation Verification"
echo "=============================================="
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "  Node.js version: $NODE_VERSION"
else
    echo "  ❌ Node.js not found. Please install Node.js 18+"
    exit 1
fi

# Check npm
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo "  npm version: $NPM_VERSION"
else
    echo "  ❌ npm not found"
    exit 1
fi

# Check if node_modules exists
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  Dependencies installed: Yes"
else
    echo "  ⚠️  Dependencies not installed. Run: npm install"
    exit 1
fi

# Check key files
echo "✓ Checking core files..."
FILES=(
    "package.json"
    "next.config.js"
    "tsconfig.json"
    "tailwind.config.ts"
    "app/page.tsx"
    "app/simulator/page.tsx"
    "lib/types.ts"
    "store/simulator-store.ts"
    "components/context-visualizer.tsx"
)

MISSING_FILES=0
for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $file"
    else
        echo "  ❌ Missing: $file"
        MISSING_FILES=$((MISSING_FILES + 1))
    fi
done

if [ $MISSING_FILES -gt 0 ]; then
    echo ""
    echo "❌ $MISSING_FILES core files are missing"
    exit 1
fi

# Try to build
echo ""
echo "✓ Testing build..."
if npm run build &> /dev/null; then
    echo "  Build: Success"
else
    echo "  ❌ Build failed. Check for errors with: npm run build"
    exit 1
fi

# Success
echo ""
echo "✅ Installation verified successfully!"
echo ""
echo "🚀 Ready to start:"
echo "   npm run dev"
echo ""
echo "📖 Then open: http://localhost:3000"
echo ""
