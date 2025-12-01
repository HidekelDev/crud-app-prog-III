#!/bin/bash

echo "🔍 CRUD App - Installation Verification"
echo "========================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    echo "  ✅ Node.js $(node --version) installed"
else
    echo "  ❌ Node.js not found"
fi

# Check npm packages
echo ""
echo "✓ Checking npm packages..."
if [ -f package.json ]; then
    echo "  ✅ package.json exists"
    if [ -d node_modules ]; then
        echo "  ✅ node_modules installed"
    fi
fi

# Check Python
echo ""
echo "✓ Checking Python..."
if command -v python3 &> /dev/null; then
    echo "  ✅ Python $(python3 --version 2>&1 | awk '{print $2}') installed"
else
    echo "  ❌ Python3 not found"
fi

# Check project structure
echo ""
echo "✓ Checking project structure..."
directories=("src" "tests" "views" "public" "data" ".github")
for dir in "${directories[@]}"; do
    if [ -d "$dir" ]; then
        echo "  ✅ $dir/ exists"
    else
        echo "  ❌ $dir/ missing"
    fi
done

# Check key files
echo ""
echo "✓ Checking key files..."
files=(
    "src/server.js"
    "src/routes/products.js"
    "src/routes/jira.js"
    "tests/test_crud_selenium.py"
    "tests/test_crud_js.js"
    ".env"
    "README.md"
    "GETTING_STARTED.md"
)
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file exists"
    else
        echo "  ❌ $file missing"
    fi
done

# Check server
echo ""
echo "✓ Checking server status..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "  ✅ Server is running on http://localhost:3000"
else
    echo "  ⚠️  Server not running (start with: npm start)"
fi

# Check Jira configuration
echo ""
echo "✓ Checking Jira configuration..."
if [ -f .env ]; then
    if grep -q "JIRA_HOST" .env; then
        echo "  ✅ Jira credentials configured"
    fi
fi

echo ""
echo "========================================"
echo "✅ Verification Complete!"
echo "========================================"
echo ""
echo "Next: npm start && python tests/run_tests.py"
