/**
 * Snyk CLI - Main Command Interface
 */

import { Command } from 'commander';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import chalk from 'chalk';
import ora from 'ora';
import * as api from './lib/api.js';
import { setConfig, getConfig, getAllConfig, clearConfig } from './lib/config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load package.json
const packageJson = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf-8')
);

const program = new Command();

// Configure main program
program
  .name('snyk')
  .description(chalk.cyan('Snyk API CLI - Security scanning and vulnerability management'))
  .version(packageJson.version, '-v, --version', 'output the current version')
  .addHelpText('after', `
${chalk.bold('Examples:')}
  $ snyk config set token <your-token>
  $ snyk orgs list --json
  $ snyk projects list --org <org-id>
  $ snyk test package --name lodash --version 4.17.20
  $ snyk issues list --org <org-id>

${chalk.bold('API Documentation:')}
  ${chalk.blue('https://docs.snyk.io/snyk-api-info/')}

${chalk.bold('Get API Token:')}
  ${chalk.blue('https://app.snyk.io/account')}
`);

// Config commands
const config = program.command('config').description('Manage configuration');

config
  .command('set')
  .description('Set a configuration value')
  .argument('<key>', 'Configuration key')
  .argument('<value>', 'Configuration value')
  .action((key, value) => {
    setConfig(key, value);
    console.log(chalk.green(`✓ Set ${key} = ${value}`));
  });

config
  .command('get')
  .description('Get a configuration value')
  .argument('<key>', 'Configuration key')
  .action((key) => {
    const value = getConfig(key);
    console.log(value || chalk.gray('(not set)'));
  });

config
  .command('list')
  .description('List all configuration')
  .action(() => {
    const cfg = getAllConfig();
    console.log(JSON.stringify(cfg, null, 2));
  });

config
  .command('clear')
  .description('Clear all configuration')
  .action(() => {
    clearConfig();
    console.log(chalk.green('✓ Configuration cleared'));
  });

// Organizations commands
const orgs = program.command('orgs').description('Manage organizations');

orgs
  .command('list')
  .description('List organizations')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    const spinner = ora('Fetching organizations...').start();
    try {
      const data = await api.get('/orgs');
      spinner.succeed('Organizations retrieved');
      console.log(options.json ? JSON.stringify(data, null, 2) : data);
    } catch (error) {
      spinner.fail('Failed to fetch organizations');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

orgs
  .command('get')
  .description('Get organization by ID')
  .argument('<id>', 'Organization ID')
  .option('--json', 'Output as JSON')
  .action(async (id, options) => {
    const spinner = ora(`Fetching organization ${id}...`).start();
    try {
      const data = await api.get(`/org/${id}`);
      spinner.succeed('Organization retrieved');
      console.log(options.json ? JSON.stringify(data, null, 2) : data);
    } catch (error) {
      spinner.fail('Failed to fetch organization');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

// Projects commands
const projects = program.command('projects').description('Manage projects');

projects
  .command('list')
  .description('List projects in an organization')
  .option('--org <id>', 'Organization ID')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    if (!options.org) {
      console.error(chalk.red('Error: --org <id> is required'));
      process.exit(1);
    }
    const spinner = ora('Fetching projects...').start();
    try {
      const data = await api.get(`/org/${options.org}/projects`);
      spinner.succeed('Projects retrieved');
      console.log(options.json ? JSON.stringify(data, null, 2) : data);
    } catch (error) {
      spinner.fail('Failed to fetch projects');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

projects
  .command('get')
  .description('Get project by ID')
  .argument('<id>', 'Project ID')
  .option('--org <id>', 'Organization ID')
  .option('--json', 'Output as JSON')
  .action(async (id, options) => {
    if (!options.org) {
      console.error(chalk.red('Error: --org <id> is required'));
      process.exit(1);
    }
    const spinner = ora(`Fetching project ${id}...`).start();
    try {
      const data = await api.get(`/org/${options.org}/project/${id}`);
      spinner.succeed('Project retrieved');
      console.log(options.json ? JSON.stringify(data, null, 2) : data);
    } catch (error) {
      spinner.fail('Failed to fetch project');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

// Test commands
const test = program.command('test').description('Test packages for vulnerabilities');

test
  .command('package')
  .description('Test a package for vulnerabilities')
  .option('--name <name>', 'Package name')
  .option('--version <version>', 'Package version')
  .option('--type <type>', 'Package type (npm, maven, pypi, etc.)', 'npm')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    if (!options.name || !options.version) {
      console.error(chalk.red('Error: --name and --version are required'));
      process.exit(1);
    }
    const spinner = ora(`Testing ${options.name}@${options.version}...`).start();
    try {
      const data = await api.post('/test', {
        packageManager: options.type,
        name: options.name,
        version: options.version,
      });
      spinner.succeed('Test complete');
      console.log(options.json ? JSON.stringify(data, null, 2) : data);
    } catch (error) {
      spinner.fail('Failed to test package');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

// Issues commands
const issues = program.command('issues').description('Manage security issues');

issues
  .command('list')
  .description('List issues for an organization')
  .option('--org <id>', 'Organization ID')
  .option('--severity <level>', 'Filter by severity (low, medium, high, critical)')
  .option('--json', 'Output as JSON')
  .action(async (options) => {
    if (!options.org) {
      console.error(chalk.red('Error: --org <id> is required'));
      process.exit(1);
    }
    const spinner = ora('Fetching issues...').start();
    try {
      const params = options.severity ? { severity: options.severity } : {};
      const data = await api.get(`/org/${options.org}/issues`, params);
      spinner.succeed('Issues retrieved');
      console.log(options.json ? JSON.stringify(data, null, 2) : data);
    } catch (error) {
      spinner.fail('Failed to fetch issues');
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

// Global error handler
process.on('unhandledRejection', (error) => {
  console.error(chalk.red('Unhandled error:'), error);
  process.exit(1);
});

// Parse command line arguments
program.parse(process.argv);
