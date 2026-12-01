#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Read the approved-spec issues data
const issuesPath = path.join(__dirname, '..', 'data', 'github_issues_approved.json');
const raw = fs.readFileSync(issuesPath, 'utf8');
let issues;
try {
  issues = JSON.parse(raw);
} catch (e) {
  console.error('Failed to parse issues JSON:', e);
  process.exit(1);
}

// Extract items with approved-spec label (they are already filtered)
const items = issues.items || [];

// Generate markdown report
const lines = [];
lines.push('# GitHub Approved-Spec Issues Report');
lines.push('');
lines.push(`Generated on ${new Date().toISOString()}`);
lines.push('');
lines.push(`Total issues found: ${items.length}`);
lines.push('');

items.forEach(item => {
  lines.push(`## Issue #${item.number}`);
  lines.push(`**Title:** ${item.title}`);
  lines.push(`**URL:** ${item.html_url}`);
  lines.push(`**Labels:** ${item.labels.map(l => l.name).join(', ')}`);
  lines.push('');
});

const reportPath = path.join(__dirname, '..', 'data', 'approved_spec_report.md');
fs.writeFileSync(reportPath, lines.join('\n'));
console.log(`Wrote report to ${reportPath}`);