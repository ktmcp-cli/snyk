/**
 * Configuration Management
 *
 * Handles API token storage and configuration using conf package
 */

import Conf from 'conf';
import { config as dotenvConfig } from 'dotenv';

// Load environment variables
dotenvConfig();

const config = new Conf({
  projectName: 'snyk-cli',
  defaults: {
    token: process.env.SNYK_TOKEN || '',
    baseUrl: process.env.SNYK_BASE_URL || 'https://api.snyk.io/v1',
  },
});

/**
 * Get configuration value
 * @param {string} key - Configuration key
 * @returns {*} Configuration value
 */
export function getConfig(key) {
  return config.get(key);
}

/**
 * Set configuration value
 * @param {string} key - Configuration key
 * @param {*} value - Configuration value
 */
export function setConfig(key, value) {
  config.set(key, value);
}

/**
 * Get all configuration
 * @returns {Object} All configuration values
 */
export function getAllConfig() {
  return config.store;
}

/**
 * Delete configuration value
 * @param {string} key - Configuration key
 */
export function deleteConfig(key) {
  config.delete(key);
}

/**
 * Clear all configuration
 */
export function clearConfig() {
  config.clear();
}

/**
 * Get API token from config or environment
 * @returns {string} API token
 * @throws {Error} If API token is not configured
 */
export function getToken() {
  const token = getConfig('token') || process.env.SNYK_TOKEN;

  if (!token) {
    throw new Error(
      'API token not configured. Set it with: snyk config set token <your-token>\n' +
      'Or set SNYK_TOKEN environment variable.\n' +
      'Get your API token at: https://app.snyk.io/account'
    );
  }

  return token;
}

/**
 * Get base URL from config or environment
 * @returns {string} Base URL
 */
export function getBaseUrl() {
  return getConfig('baseUrl') || process.env.SNYK_BASE_URL || 'https://api.snyk.io/v1';
}
