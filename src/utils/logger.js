/**
 * logger.js
 * ---------
 * Centralized terminal output for the CLI agent.
 *
 * Every other module talks to the user through this logger so we can keep
 * a consistent visual language: banners, step indicators, success/error
 * markers, dim "thought" lines, etc. Using one module also means we only
 * import chalk in one place, which makes it easy to swap colour libraries.
 */

const chalk = require('chalk');

const SEPARATOR = '━'.repeat(60);

/** Print the big startup banner. */
function banner() {
  console.log();
  console.log(chalk.cyan(SEPARATOR));
  console.log(chalk.bold.cyan('   AI WEBSITE AGENT  ·  Conversational Code Cloner'));
  console.log(chalk.cyan(SEPARATOR));
  console.log(chalk.gray('   Type your instruction in natural language.'));
  console.log(chalk.gray('   Examples:'));
  console.log(chalk.gray('     • clone https://www.scaler.com/'));
  console.log(chalk.gray('     • clone https://example.com as a light ed-tech site'));
  console.log(chalk.gray('     • make the hero section more modern'));
  console.log(chalk.gray('     • add a testimonials section'));
  console.log(chalk.gray('   Commands: /help, /history, /clear, /exit'));
  console.log(chalk.cyan(SEPARATOR));
  console.log();
}

function section(title) {
  console.log();
  console.log(chalk.magenta('▌ ') + chalk.bold.magenta(title));
  console.log(chalk.magenta('─'.repeat(Math.min(60, title.length + 4))));
}

function step(label) {
  console.log(chalk.cyan('  → ') + chalk.white(label));
}

function thought(text) {
  console.log(chalk.gray('  · ') + chalk.gray.italic(text));
}

function success(text) {
  console.log(chalk.green('  ✓ ') + chalk.white(text));
}

function warn(text) {
  console.log(chalk.yellow('  ! ') + chalk.yellow(text));
}

function error(text) {
  console.log(chalk.red('  ✗ ') + chalk.red(text));
}

function info(text) {
  console.log(chalk.blue('  i ') + chalk.white(text));
}

function user(text) {
  console.log(chalk.bold.green('USER ▸ ') + chalk.white(text));
}

function agent(text) {
  console.log(chalk.bold.cyan('AGENT ▸ ') + chalk.white(text));
}

function divider() {
  console.log(chalk.gray('─'.repeat(60)));
}

function plain(text = '') {
  console.log(text);
}

module.exports = {
  banner,
  section,
  step,
  thought,
  success,
  warn,
  error,
  info,
  user,
  agent,
  divider,
  plain,
  chalk,
};
