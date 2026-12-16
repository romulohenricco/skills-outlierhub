#!/usr/bin/env node

/**
 * @megabrain/media-buyer-squad CLI
 *
 * Commands:
 *   info          Show squad information
 *   agents        List all agents
 *   skills        List all skills
 *   route <text>  Route user intent to skill
 *   validate      Validate package integrity
 *   install <dir> Install squad to project
 *   mcp           Generate MCP configuration
 */

const fs = require('fs');
const path = require('path');

// Load the squad module
const squad = require('../lib');
const mcp = require('../mcp');
const config = require('../config');

const args = process.argv.slice(2);
const command = args[0];

// Colors
const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m'
};

function print(text, color = 'reset') {
  console.log(`${c[color]}${text}${c.reset}`);
}

function header(title) {
  print(`\n${'─'.repeat(60)}`, 'gray');
  print(`  ${title}`, 'cyan');
  print(`${'─'.repeat(60)}`, 'gray');
}

// ============================================================================
// Commands
// ============================================================================

function showHelp() {
  console.log(`
${c.cyan}media-buyer-squad${c.reset} - Multi-Agent Paid Traffic System

${c.bold}Usage:${c.reset}
  mbs <command> [options]

${c.bold}Commands:${c.reset}
  ${c.green}info${c.reset}              Show squad information
  ${c.green}agents${c.reset}            List all agents with details
  ${c.green}skills${c.reset}            List all skills by category
  ${c.green}route${c.reset} <text>      Route user intent to skill
  ${c.green}validate${c.reset}          Validate package integrity
  ${c.green}install${c.reset} <dir>     Install squad to project directory
  ${c.green}mcp${c.reset}               Generate MCP configuration

${c.bold}Examples:${c.reset}
  mbs info
  mbs agents
  mbs skills --category diagnostic
  mbs route "meu CPA está muito alto"
  mbs install /path/to/project
  mbs mcp > .mcp.json

${c.bold}Environment:${c.reset}
  EXA_API_KEY         Required for web search
  META_ACCESS_TOKEN   Meta Ads and pixel MCP servers
  META_AD_ACCOUNT_ID  Meta Ads MCP server (act_...)
  META_PIXEL_ID       Optional for @pixel-specialist
`);
}

function showInfo() {
  const stats = config.getStatistics();

  console.log(`
╔══════════════════════════════════════════════════════════════╗
║           ${c.cyan}@megabrain/media-buyer-squad${c.reset}                         ║
║        Multi-Agent Paid Traffic System                       ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║   Version:    ${squad.version.padEnd(42)}║
║   Agents:     ${String(stats.agents).padEnd(42)}║
║   Skills:     ${String(stats.skills).padEnd(42)}║
║   Frameworks: ${String(stats.frameworks).padEnd(42)}║
║   Experts:    ${String(stats.experts).padEnd(42)}║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
`);

  header('Expert Sources');
  for (const [id, expert] of Object.entries(squad.experts)) {
    const bar = '█'.repeat(Math.floor(expert.frameworks / 2));
    console.log(`  ${expert.name.padEnd(20)} ${bar} ${expert.frameworks} (${expert.weight})`);
  }

  header('Skill Categories');
  for (const [cat, skills] of Object.entries(squad.skillCategories)) {
    console.log(`  ${cat.padEnd(15)} ${skills.length} skills`);
  }
}

function listAgents() {
  header('Media Buyer Squad - Agents');

  const agents = config.getAgents();

  for (const agent of agents) {
    console.log(`
  ${c.bold}${agent.icon || '🤖'} ${agent.name}${c.reset} (${agent.id})
     Role:       ${agent.role}
     Archetype:  ${agent.archetype}
     Activation: ${c.cyan}@${agent.id}${c.reset}
     When:       ${agent.whenToUse}
`);
  }
}

function listSkills(categoryFilter = null) {
  header('Media Buyer Squad - Skills');

  const categories = ['diagnostic', 'generative', 'optimization', 'strategic', 'automation'];

  for (const category of categories) {
    if (categoryFilter && category !== categoryFilter) continue;

    const skills = config.getSkillsByCategory(category);
    console.log(`\n  ${c.bold}${category.toUpperCase()}${c.reset} (${skills.length} skills)`);

    for (const skill of skills) {
      const primaryAgents = skill.agents?.primary?.join(', ') || 'N/A';
      console.log(`    • ${skill.id.padEnd(30)} ${c.gray}${primaryAgents}${c.reset}`);
    }
  }
  console.log();
}

function routeIntent(text) {
  if (!text) {
    print('Error: Please provide text to route', 'red');
    print('Example: mbs route "meu CPA está alto"', 'gray');
    process.exit(1);
  }

  header('Intent Routing');
  console.log(`  Input: "${text}"\n`);

  const result = squad.routeIntent(text);

  if (result.fallback) {
    print('  ⚠️  No specific skill matched', 'yellow');
    print(`  Fallback to: ${result.agent}`, 'gray');
  } else {
    print(`  ✅ Match found!`, 'green');
    console.log(`
  Skill:      ${c.cyan}${result.skill}${c.reset}
  Agent:      ${result.agent}
  Confidence: ${(result.confidence * 100).toFixed(0)}%
  Priority:   ${result.priority || 'N/A'}
`);
  }
}

function validatePackage() {
  // Delegate to validation script
  require('../scripts/validate-squad.js');
}

function installToProject(targetDir) {
  if (!targetDir) {
    print('Error: Please provide target directory', 'red');
    print('Example: mbs install /path/to/project', 'gray');
    process.exit(1);
  }

  const absolutePath = path.resolve(targetDir);

  if (!fs.existsSync(absolutePath)) {
    print(`Error: Directory does not exist: ${absolutePath}`, 'red');
    process.exit(1);
  }

  header('Installing Media Buyer Squad');
  print(`  Target: ${absolutePath}`, 'gray');

  let result;
  try {
    result = squad.install(absolutePath);
  } catch (err) {
    print(`  ${err.message}`, 'red');
    process.exit(1);
  }

  if (result.success) {
    print(`\n  ✅ Installation complete!`, 'green');
    console.log(`
  Installed to: ${result.installedTo}
  Agents:       ${result.agents}
  Skills:       ${result.skills}

  Next steps:
  1. Configure environment variables
  2. Set up MCP servers: mbs mcp > .mcp.json
  3. Activate agents: @ad-midas, @performance-analyst, etc.
`);
  } else {
    print(`  ❌ Installation failed`, 'red');
    process.exit(1);
  }
}

function generateMcpConfig() {
  // As chaves saem como ${VARIAVEL}; o Claude Code troca pelo valor do ambiente
  const config = mcp.generateMcpConfig({ squadDir: path.resolve(__dirname, '..').replace(/\\/g, '/') });

  // Output JSON to stdout (can be piped to file)
  console.log(JSON.stringify(config, null, 2));
}

// ============================================================================
// Main
// ============================================================================

switch (command) {
  case 'info':
  case 'i':
    showInfo();
    break;

  case 'agents':
  case 'a':
    listAgents();
    break;

  case 'skills':
  case 's':
    const catIndex = args.indexOf('--category');
    const category = catIndex !== -1 ? args[catIndex + 1] : null;
    listSkills(category);
    break;

  case 'route':
  case 'r':
    routeIntent(args.slice(1).join(' '));
    break;

  case 'validate':
  case 'v':
    validatePackage();
    break;

  case 'install':
    installToProject(args[1]);
    break;

  case 'mcp':
  case 'm':
    generateMcpConfig();
    break;

  case 'help':
  case '-h':
  case '--help':
    showHelp();
    break;

  default:
    if (command) {
      print(`Unknown command: ${command}`, 'red');
    }
    showHelp();
    break;
}
