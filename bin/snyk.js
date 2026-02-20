#!/usr/bin/env node

/**
 * Snyk CLI - Main Entry Point
 *
 * Production-ready CLI for Snyk API
 * Security scanning and vulnerability management
 */

import('../src/index.js').catch(err => {
  console.error('Failed to start CLI:', err);
  process.exit(1);
});
