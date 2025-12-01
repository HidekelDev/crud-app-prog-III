#!/bin/bash

# CRUD App - Quick Setup Script
# This script sets up everything needed to run Selenium tests

echo "🚀 CRUD App - Selenium Automation Setup"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Check if Node.js is installed
echo -e "${YELLOW}[1/5] Checking Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}Node.js not found. Please install Node.js first.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node --version) found${NC}"

# Step 2: Install Node dependencies
echo -e "${YELLOW}[2/5] Installing Node.js dependencies...${NC}"
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencies installed${NC}"
else
    echo -e "${RED}Failed to install dependencies${NC}"
    exit 1
fi

# Step 3: Check if Python is installed
echo -e "${YELLOW}[3/5] Checking Python...${NC}"
if ! command -v python3 &> /dev/null; then
    echo -e "${RED}Python 3 not found. Please install Python 3.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Python $(python3 --version) found${NC}"

# Step 4: Install Python dependencies
echo -e "${YELLOW}[4/5] Installing Python dependencies...${NC}"
pip3 install -q -r tests/requirements.txt
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Python dependencies installed${NC}"
else
    echo -e "${RED}Failed to install Python dependencies${NC}"
    exit 1
fi

# Step 5: Check Chrome and ChromeDriver
echo -e "${YELLOW}[5/5] Checking Chrome/ChromeDriver...${NC}"
if ! command -v google-chrome &> /dev/null && ! command -v /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome &> /dev/null; then
    echo -e "${YELLOW}Warning: Chrome not found. Please install Google Chrome.${NC}"
else
    echo -e "${GREEN}✓ Chrome found${NC}"
fi

# Create directories
mkdir -p screenshots
mkdir -p test_results
mkdir -p drivers

echo ""
echo -e "${GREEN}=========================================="
echo "✓ Setup Complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Start the CRUD app: npm start"
echo "2. In another terminal, run tests:"
echo "   Python: python tests/run_tests.py"
echo "   JavaScript: npm run test:js"
echo ""
echo "Documentation:"
echo "  - SELENIUM_SETUP.md - Detailed setup instructions"
echo "  - JIRA_AUTOMATION_GUIDE.md - Jira integration guide"
echo "  - README.md - CRUD app documentation"
echo ""
