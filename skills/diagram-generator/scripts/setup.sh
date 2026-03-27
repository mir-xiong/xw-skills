#!/usr/bin/env bash

# Setup script for diagram-generator skill
# Installs beautiful-mermaid npm package

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$(dirname "$SCRIPT_DIR")"

echo "Setting up diagram-generator skill..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Node.js version: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "Error: npm is not installed"
    exit 1
fi

echo "npm version: $(npm --version)"

# Create package.json if it doesn't exist
if [ ! -f "$SKILL_DIR/package.json" ]; then
    echo "Creating package.json..."
    cat > "$SKILL_DIR/package.json" <<EOF
{
  "name": "diagram-generator-skill",
  "version": "1.0.0",
  "type": "module",
  "description": "Diagram generation skill using beautiful-mermaid",
  "private": true,
  "dependencies": {
    "beautiful-mermaid": "^1.1.3"
  }
}
EOF
fi

# Install dependencies
echo "Installing beautiful-mermaid..."
cd "$SKILL_DIR"
npm install

echo ""
echo "✓ Setup complete!"
echo ""
echo "Test the installation:"
echo "  node scripts/render.mjs --code 'graph TD; A-->B' --format ascii"
