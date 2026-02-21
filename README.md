![Banner](banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# Snyk CLI

Production-ready command-line interface for the [Snyk API](https://snyk.io/) - Security scanning and vulnerability management platform.

> **⚠️ Unofficial CLI** - This tool is not officially sponsored, endorsed, or maintained by Snyk. It is an independent project built on the public Snyk API. API documentation: https://docs.snyk.io/snyk-api-info/

## Features

- List organizations and projects
- Test packages for vulnerabilities
- View security issues across projects
- Filter issues by severity
- JSON and pretty-print output formats
- Persistent configuration storage
- Progress indicators for long-running operations

## Why CLI > MCP

### The MCP Problem

Model Context Protocol (MCP) servers introduce unnecessary complexity and failure points for API access:

1. **Extra Infrastructure Layer**: MCP requires running a separate server process that sits between your AI agent and the API
2. **Cognitive Overhead**: Agents must learn MCP-specific tool schemas on top of the actual API semantics
3. **Debugging Nightmare**: When things fail, you're debugging three layers (AI → MCP → API) instead of two (AI → API)
4. **Limited Flexibility**: MCP servers often implement a subset of API features, forcing you to extend or work around limitations
5. **Maintenance Burden**: Every API change requires updating both the MCP server and documentation

### The CLI Advantage

A well-designed CLI is the superior abstraction for AI agents:

1. **Zero Runtime Dependencies**: No server process to start, monitor, or crash
2. **Direct API Access**: One hop from agent to API with transparent HTTP calls
3. **Human + AI Usable**: Same tool works perfectly for both developers and agents
4. **Self-Documenting**: Built-in `--help` text provides complete usage information
5. **Composable**: Standard I/O allows piping, scripting, and integration with other tools
6. **Better Errors**: Direct error messages from the API without translation layers
7. **Instant Debugging**: `--json` gives you the exact API response for inspection

**Example Complexity Comparison:**

MCP approach:
```
AI Agent → MCP Tool Schema → MCP Server → HTTP Request → API → Response Chain (reverse)
```

CLI approach:
```
AI Agent → Shell Command → HTTP Request → API → Direct Response
```

The CLI is simpler, faster, more reliable, and easier to debug.

## Installation

```bash
npm install -g @ktmcp-cli/snyk
```

## Configuration

### Set API Token

Get your API token from https://app.snyk.io/account

```bash
snyk config set token YOUR_API_TOKEN_HERE
```

### Environment Variables

Alternatively, use environment variables:

```bash
export SNYK_TOKEN=your_token_here
export SNYK_BASE_URL=https://api.snyk.io/v1  # Optional
```

### View Configuration

```bash
# Show all config
snyk config list

# Get specific value
snyk config get token

# Clear config
snyk config clear
```

## Usage

### Organizations

```bash
# List organizations
snyk orgs list

# Get specific organization
snyk orgs get <org-id>

# Get as JSON
snyk orgs list --json
```

### Projects

```bash
# List projects in an organization
snyk projects list --org <org-id>

# Get specific project
snyk projects get <project-id> --org <org-id>

# Get as JSON
snyk projects list --org <org-id> --json
```

### Test Packages

```bash
# Test an npm package
snyk test package --name lodash --version 4.17.20

# Test a Maven package
snyk test package --name commons-io --version 2.6 --type maven

# Test a Python package
snyk test package --name django --version 3.1.0 --type pypi

# Get as JSON
snyk test package --name lodash --version 4.17.20 --json
```

### Security Issues

```bash
# List all issues for an organization
snyk issues list --org <org-id>

# Filter by severity
snyk issues list --org <org-id> --severity critical
snyk issues list --org <org-id> --severity high

# Get as JSON
snyk issues list --org <org-id> --json
```

## Output Formats

All commands support `--json` flag for machine-readable output:

```bash
snyk orgs list --json | jq '.orgs[0]'
```

## Error Handling

The CLI provides clear error messages with suggestions:

```bash
$ snyk orgs list
✗ API token not configured. Set it with: snyk config set token <your-token>
```

## Development

```bash
# Clone and install
git clone https://github.com/ktmcp-cli/snyk.git
cd snyk
npm install

# Link locally
npm link

# Run
snyk --help
```

## License

MIT

## Links

- [Snyk Website](https://snyk.io/)
- [Snyk API Documentation](https://docs.snyk.io/snyk-api-info/)
- [GitHub Repository](https://github.com/ktmcp-cli/snyk)
- [npm Package](https://www.npmjs.com/package/@ktmcp-cli/snyk)


---

## Support KTMCP

If you find this CLI useful, we'd greatly appreciate your support! Share your experience on:
- Reddit
- Twitter/X
- Hacker News

**Incentive:** Users who can demonstrate that their support/advocacy helped advance KTMCP will have their feature requests and issues prioritized.

Just be mindful - these are real accounts and real communities. Authentic mentions and genuine recommendations go a long way!

## Support This Project

If you find this CLI useful, we'd appreciate support across Reddit, Twitter, Hacker News, or Moltbook. Please be mindful - these are real community accounts. Contributors who can demonstrate their support helped advance KTMCP will have their PRs and feature requests prioritized.
