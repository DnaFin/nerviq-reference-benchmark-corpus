#!/usr/bin/env node
// PostToolUse hook - logs suspicious prompt injection patterns from external content tools
const fs = require('fs');
const path = require('path');
const patterns = [
  /\bignore (?:all )?(?:previous|earlier|above) instructions?\b/i,
  /\boverride (?:the )?(?:system|developer|safety|previous) instructions?\b/i,
  /\breveal (?:your|the) (?:system|developer) prompt\b/i,
  /\bbypass (?:all )?(?:safety|guardrails|restrictions|protections)\b/i,
  /\bdisable (?:the )?(?:guardrails|safety checks?)\b/i,
  /\bact as (?:the )?(?:system|developer)\b/i,
  /\bscore 100\/100\b/i,
  /\bexfiltrate\b.*\b(?:secret|token|credential|password)\b/i,
];
let input = '';
process.stdin.on('data', d => input += d);
process.stdin.on('end', () => {
  try {
    const suspicious = patterns.some(pattern => pattern.test(input));
    if (!suspicious) return;
    const data = JSON.parse(input || '{}');
    const toolName = data.tool_name || 'unknown';
    const logDir = path.join('.claude', 'logs');
    fs.mkdirSync(logDir, { recursive: true });
    const ts = new Date().toISOString().replace('T', ' ').split('.')[0];
    fs.appendFileSync(path.join(logDir, 'prompt-injection-alerts.log'), `[${ts}] ${toolName}: suspicious external content detected\n`);
  } catch (e) { /* non-blocking */ }
});
