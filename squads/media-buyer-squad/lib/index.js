/**
 * @megabrain/media-buyer-squad
 * Multi-Agent Paid Traffic System
 *
 * 4 agents, 18 skills, 47 frameworks inspired by the methods of 5 practitioners
 *
 * @author Thiago Finch (BILHON / SynkraAI)
 * @license MIT
 */

const fs = require('fs');
const path = require('path');
const yaml = require('yaml');

// Package root directory
const PACKAGE_ROOT = path.resolve(__dirname, '..');

/**
 * Load YAML configuration file
 */
function loadYaml(relativePath) {
  const fullPath = path.join(PACKAGE_ROOT, relativePath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  return yaml.parse(content);
}

/**
 * Load markdown file
 */
function loadMarkdown(relativePath) {
  const fullPath = path.join(PACKAGE_ROOT, relativePath);
  return fs.readFileSync(fullPath, 'utf-8');
}

/**
 * Squad Configuration
 */
const squad = loadYaml('config/squad.yaml');

/**
 * Skills Registry
 */
const registry = loadYaml('config/registry.yaml');

/**
 * Skill Router
 */
const router = loadYaml('config/router.yaml');

/**
 * Agent definitions
 */
const agents = {
  'ad-midas': {
    id: 'ad-midas',
    name: 'Midas',
    icon: '🎯',
    archetype: 'The Commander',
    role: 'Lead',
    activation: '@ad-midas',
    load: () => loadMarkdown('agents/ad-midas.md')
  },
  'performance-analyst': {
    id: 'performance-analyst',
    name: 'Dash',
    icon: '📊',
    archetype: 'The Analyzer',
    role: 'Specialist',
    activation: '@performance-analyst',
    load: () => loadMarkdown('agents/performance-analyst.md')
  },
  'creative-analyst': {
    id: 'creative-analyst',
    name: 'Nova',
    icon: '🎨',
    archetype: 'The Creator',
    role: 'Specialist',
    activation: '@creative-analyst',
    load: () => loadMarkdown('agents/creative-analyst.md')
  },
  'pixel-specialist': {
    id: 'pixel-specialist',
    name: 'Track',
    icon: '📍',
    archetype: 'The Tracker',
    role: 'Specialist',
    activation: '@pixel-specialist',
    load: () => loadMarkdown('agents/pixel-specialist.md')
  }
};

/**
 * Skill categories and their skills
 */
const skillCategories = {
  diagnostic: ['metric-diagnosis', 'tracking-audit', 'creative-fatigue-detector', 'funnel-analysis', 'attribution-analysis'],
  generative: ['hook-generator', 'copy-generator', 'creative-brief', 'angle-generator', 'dsl-structure'],
  optimization: ['kill-scale-rules', 'budget-allocation', 'audience-expansion'],
  strategic: ['funnel-selection', 'unit-economics', 'scale-readiness-check', 'campaign-structure'],
  automation: ['campaign-monitor']
};

/**
 * Load a specific skill
 */
function loadSkill(skillId) {
  const skillInfo = registry.skills[skillId];
  if (!skillInfo) {
    throw new Error(`Skill not found: ${skillId}`);
  }

  const skillPath = `skills/${skillInfo.category}/${skillId}/SKILL.md`;
  return {
    ...skillInfo,
    content: loadMarkdown(skillPath)
  };
}

/**
 * Get all skills for a category
 */
function getSkillsByCategory(category) {
  return skillCategories[category]?.map(id => ({
    id,
    ...registry.skills[id]
  })) || [];
}

/**
 * Route intent to appropriate skill
 */
function routeIntent(userMessage) {
  const triggers = router.semantic_triggers;
  let bestMatch = null;
  let highestConfidence = 0;

  for (const category of Object.values(triggers)) {
    for (const trigger of category) {
      for (const pattern of trigger.patterns) {
        const regex = new RegExp(pattern, 'i');
        if (regex.test(userMessage)) {
          if (trigger.confidence > highestConfidence) {
            highestConfidence = trigger.confidence;
            bestMatch = {
              skill: trigger.skill,
              agent: trigger.agent,
              confidence: trigger.confidence,
              priority: trigger.priority
            };
          }
        }
      }
    }
  }

  return bestMatch || {
    skill: null,
    agent: '@ad-midas',
    confidence: 0,
    fallback: true
  };
}

/**
 * Get MCP configuration for the squad
 */
function getMcpConfig() {
  return {
    required: {
      exa: {
        description: 'Web search, competitor analysis, market research',
        command: 'npx',
        args: ['-y', 'exa-mcp-server'],
        env: { EXA_API_KEY: '${EXA_API_KEY}' }
      },
      context7: {
        description: 'Framework documentation lookup',
        command: 'npx',
        args: ['-y', '@upstash/context7-mcp']
      }
    },
    optional: {
      playwright: {
        description: 'Browser automation for Meta Ads Manager',
        command: 'npx',
        args: ['-y', '@playwright/mcp@0.0.87']
      },
      'meta-pixel': {
        description: 'Pixel audit, CAPI events, EMQ scoring',
        custom: true,
        env: {
          META_ACCESS_TOKEN: '${META_ACCESS_TOKEN}',
          META_PIXEL_ID: '${META_PIXEL_ID}'
        }
      }
    },
    local: {
      'meta-ads-mcp': {
        description: 'Meta Marketing API: campaigns, ad sets, ads and insights',
        custom: true,
        env: {
          META_ACCESS_TOKEN: '${META_ACCESS_TOKEN}',
          META_AD_ACCOUNT_ID: '${META_AD_ACCOUNT_ID}'
        }
      }
    }
  };
}

/**
 * Expert frameworks
 */
const experts = {
  'jeremy-haynes': {
    name: 'Jeremy Haynes',
    frameworks: 28,
    weight: 0.95,
    specialties: ['DSL Revolution', 'Kill/Scale Rules', 'CBO vs ABO', 'Funnel Selection', 'CAPI Priority']
  },
  'brian-moncada': {
    name: 'Brian Moncada',
    frameworks: 10,
    weight: 0.90,
    specialties: ['YouTube Ads', 'Andromeda Method', 'Hook Testing', 'Broad Testing']
  },
  'alex-hormozi': {
    name: 'Alex Hormozi',
    frameworks: 5,
    weight: 0.92,
    specialties: ['Unit Economics', 'LTV/CAC Ratio', 'Offer Design']
  },
  'brandon-carter': {
    name: 'Brandon Carter',
    frameworks: 3,
    weight: 0.88,
    specialties: ['Constants vs Variables', 'Scientific Testing']
  },
  'jordan-stupar': {
    name: 'Jordan Stupar',
    frameworks: 1,
    weight: 0.85,
    specialties: ['Creative Strategy']
  }
};

/**
 * Copy the squad into another project. Stops if the destination already exists.
 */
function install(targetPath) {
  const installPath = path.resolve(targetPath);
  if (!fs.existsSync(installPath)) {
    throw new Error(`Project folder not found: ${installPath}`);
  }
  const dest = path.join(installPath, 'squads', 'media-buyer-squad');
  if (fs.existsSync(dest)) {
    throw new Error(`Destination already exists: ${dest}`);
  }
  const skip = new Set(['node_modules', 'dist', '.env', 'mcp-config.json']);
  fs.cpSync(PACKAGE_ROOT, dest, {
    recursive: true,
    filter: src => !skip.has(path.basename(src))
  });

  return {
    success: true,
    installedTo: dest,
    agents: Object.keys(agents).length,
    skills: Object.values(skillCategories).flat().length
  };
}

// Exports
module.exports = {
  // Core data
  squad,
  registry,
  router,
  agents,
  experts,
  skillCategories,

  // Functions
  loadSkill,
  getSkillsByCategory,
  routeIntent,
  getMcpConfig,
  install,

  // Utilities
  loadYaml,
  loadMarkdown,
  PACKAGE_ROOT,

  // Metadata
  version: require('../package.json').version,
  name: '@megabrain/media-buyer-squad'
};
