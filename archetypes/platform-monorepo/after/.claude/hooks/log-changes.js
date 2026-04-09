#!/usr/bin/env node
// PostToolUse hook - logs all file changes with timestamps
const fs = require('fs');
const path = require('path');
let input = '';
process.stdin.on('data', d => input += d);
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    const fp = (data.tool_input && data.tool_input.file_path) || '';
    if (!fp) process.exit(0);
    const toolName = data.tool_name || 'unknown';
    const logDir = path.join('.claude', 'logs');
    fs.mkdirSync(logDir, { recursive: true });
    const ts = new Date().toISOString().replace('T', ' ').split('.')[0];
    fs.appendFileSync(path.join(logDir, 'file-changes.log'), `[${ts}] ${toolName}: ${fp}\n`);
  } catch (e) { /* non-blocking */ }
});
