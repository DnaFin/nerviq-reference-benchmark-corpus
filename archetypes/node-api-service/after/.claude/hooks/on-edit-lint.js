#!/usr/bin/env node
// PostToolUse hook - runs linter after file edits
const { execSync } = require('child_process');
const fs = require('fs');
try {
  if (fs.existsSync('package.json')) {
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    if (pkg.scripts && pkg.scripts.lint) {
      execSync('npm run lint --silent', { stdio: 'ignore', timeout: 30000 });
    }
  }
} catch (e) { /* linter not available or failed - non-blocking */ }
