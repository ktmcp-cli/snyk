# Snyk CLI - Agent Guide

This CLI provides access to the Snyk API for security scanning and vulnerability management.

## Quick Start

```bash
# Configure API token
snyk config set token YOUR_TOKEN

# List organizations
snyk orgs list --json

# List projects
snyk projects list --org <org-id> --json

# Test a package
snyk test package --name lodash --version 4.17.20 --json

# List security issues
snyk issues list --org <org-id> --json
```

## Available Commands

- `config` - Manage configuration (set, get, list, clear)
- `orgs list` - List organizations
- `orgs get <id>` - Get organization details
- `projects list --org <id>` - List projects in an organization
- `projects get <id> --org <org-id>` - Get project details
- `test package` - Test a package for vulnerabilities
- `issues list --org <id>` - List security issues

## Output Format

All commands support `--json` flag for machine-readable output. Use this flag when calling from AI agents.

## Error Handling

If a command fails, it will exit with code 1 and print an error message to stderr.

## Authentication

The CLI uses an API token for authentication. Set it using:
- `snyk config set token <token>`
- Or environment variable: `SNYK_TOKEN`

Get your API token from: https://app.snyk.io/account
