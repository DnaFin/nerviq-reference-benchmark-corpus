#!/usr/bin/env node
// SessionStart hook - prepares logs and records session entry
const fs = require('fs');
const path = require('path');
const logDir = path.join('.claude', 'logs');
fs.mkdirSync(logDir, { recursive: true });
const ts = new Date().toISOString().replace('T', ' ').split('.')[0];
fs.appendFileSync(path.join(logDir, 'sessions.log'), `[${ts}] session started\n`);
