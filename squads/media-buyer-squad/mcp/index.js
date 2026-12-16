/**
 * @megabrain/media-buyer-squad - MCP Server Configuration
 *
 * This module provides the MCP (Model Context Protocol) server configurations
 * required by the Media Buyer Squad agents.
 */

/**
 * Generate .mcp.json configuration for the squad
 *
 * @param {Object} options - Configuration options
 * @param {string} options.exaApiKey - EXA API key for web search
 * @param {string} options.metaAccessToken - Meta Graph API access token
 * @param {string} options.metaPixelId - Meta Pixel ID
 * @param {boolean} options.includeOptional - Include optional servers
 * @returns {Object} MCP configuration object
 */
function generateMcpConfig(options = {}) {
  const {
    exaApiKey = '${EXA_API_KEY}',
    metaAccessToken = '${META_ACCESS_TOKEN}',
    metaPixelId = '${META_PIXEL_ID}',
    includeOptional = true
  } = options;

  const config = {
    mcpServers: {
      // Required: Web search and research
      exa: {
        command: 'npx',
        args: [
          '-y',
          'exa-mcp-server',
          '--tools=web_search_exa,research_paper_search,company_research,crawling,competitor_finder,linkedin_search,github_search'
        ],
        env: {
          EXA_API_KEY: exaApiKey
        }
      },

      // Required: Framework documentation
      context7: {
        command: 'npx',
        args: ['-y', '@upstash/context7-mcp']
      }
    }
  };

  // Core: Meta Ads MCP (campaigns, ad sets, ads, insights)
  const metaAdAccountId = options.metaAdAccountId || '${META_AD_ACCOUNT_ID}';
  const squadDir = options.squadDir || '.';

  config.mcpServers['meta-ads-mcp'] = {
    command: 'node',
    args: [`${squadDir}/mcp/meta-ads-mcp/dist/index.js`],
    env: {
      META_ACCESS_TOKEN: metaAccessToken,
      META_AD_ACCOUNT_ID: metaAdAccountId,
      META_API_VERSION: '${META_API_VERSION:-v26.0}'
    }
  };

  // Core: Meta Pixel (CAPI, EMQ, Event Testing)
  config.mcpServers['meta-pixel'] = {
    command: 'node',
    args: [`${squadDir}/mcp/meta-pixel-server.mjs`],
    env: {
      META_ACCESS_TOKEN: metaAccessToken,
      META_PIXEL_ID: metaPixelId,
      META_API_VERSION: '${META_API_VERSION:-v26.0}'
    }
  };

  if (includeOptional) {
    // Optional: Browser automation for visual QA
    config.mcpServers.playwright = {
      command: 'npx',
      args: ['-y', '@playwright/mcp@0.0.87']
    };
  }

  return config;
}

/**
 * Get list of tools available per MCP server
 */
function getAvailableTools() {
  return {
    exa: {
      description: 'Web search and research capabilities',
      tools: [
        { name: 'web_search_exa', use: 'General web search' },
        { name: 'company_research', use: 'Research competitor companies' },
        { name: 'competitor_finder', use: 'Find competitors in a market' },
        { name: 'crawling', use: 'Crawl and extract webpage content' }
      ],
      agentsUsing: ['@ad-midas', '@performance-analyst', '@creative-analyst']
    },

    context7: {
      description: 'Framework and documentation lookup',
      tools: [
        { name: 'resolve-library-id', use: 'Find library documentation' },
        { name: 'query-docs', use: 'Query documentation content' }
      ],
      agentsUsing: ['@ad-midas', '@performance-analyst', '@creative-analyst', '@pixel-specialist']
    },

    playwright: {
      description: 'Browser automation for Meta Ads Manager',
      tools: [
        { name: 'browser_navigate', use: 'Navigate to URLs' },
        { name: 'browser_snapshot', use: 'Get page accessibility tree' },
        { name: 'browser_click', use: 'Click elements' },
        { name: 'browser_type', use: 'Type text into inputs' },
        { name: 'browser_take_screenshot', use: 'Capture screenshots' }
      ],
      agentsUsing: ['@ad-midas', '@creative-analyst'],
      status: 'operational'
    },

    'meta-pixel': {
      description: 'Meta Pixel and CAPI operations',
      tools: [
        { name: 'get_pixel_info', use: 'Get pixel configuration' },
        { name: 'get_pixel_stats', use: 'Count of each event, up to the last 7 days' },
        { name: 'send_event', use: 'Send CAPI event' },
        { name: 'test_event', use: 'Event with a test code (Meta still counts it). Needs confirm: true' },
        { name: 'get_emq_score', use: 'Event Match Quality of each web event, out of 10' }
      ],
      agentsUsing: ['@pixel-specialist'],
      status: 'requires-setup',
      setup: 'Requires META_ACCESS_TOKEN and META_PIXEL_ID'
    },

    'meta-ads-mcp': {
      description: 'Meta Marketing API — campaigns, ad sets, ads, insights and image upload',
      tools: [
        { name: 'get_account_info', use: 'Account spending and status' },
        { name: 'get_campaigns_dashboard', use: 'Compact campaign overview with auto KPIs' },
        { name: 'get_campaign_insights', use: 'Detailed metrics with date ranges' },
        { name: 'create_campaign', use: 'Create new campaign' },
        { name: 'update_campaign_status', use: 'Update campaign (status, budget, name); needs confirm=true to activate, archive or change budget' },
        { name: 'create_adset', use: 'Create ad set (targeting, budget)' },
        { name: 'create_ad', use: 'Create ad from an existing creative' },
        { name: 'upload_image', use: 'Upload image asset for creatives' },
        { name: 'create_ad_creative', use: 'Create ad creative (image + copy)' },
        { name: 'get_ads', use: 'List ads with creative and Entity ID' }
      ],
      agentsUsing: ['@ad-midas', '@performance-analyst', '@creative-analyst'],
      status: 'operational',
      setup: 'Requires META_ACCESS_TOKEN and META_AD_ACCOUNT_ID'
    }
  };
}

/**
 * Validate MCP configuration
 */
function validateMcpConfig(config) {
  const required = ['exa', 'context7'];
  const missing = required.filter(server => !config?.mcpServers?.[server]);

  return {
    valid: missing.length === 0,
    missing,
    warnings: []
  };
}

/**
 * Get environment variables template
 */
function getEnvTemplate() {
  return `# Media Buyer Squad - Required Environment Variables

# EXA API Key (Required)
# Get from: https://exa.ai
EXA_API_KEY=your_exa_api_key_here

# Meta API Credentials (MCP da Meta e @pixel-specialist)
# Get from: https://developers.facebook.com
META_ACCESS_TOKEN=your_meta_access_token_here
META_AD_ACCOUNT_ID=act_your_account_id
META_PAGE_ID=your_page_id_here
META_PIXEL_ID=your_pixel_id_here

# Additional (Optional)
# META_APP_ID=your_app_id
# META_APP_SECRET=your_app_secret
`;
}

/**
 * Setup instructions for MCP servers
 */
function getSetupInstructions() {
  return `
# Media Buyer Squad - MCP Setup

## 1. Install Required Dependencies

O pacote não está no npm. Instale as dependências na pasta do squad:

\`\`\`bash
cd squads/media-buyer-squad && npm install
cd mcp/meta-ads-mcp && npm install && npm run build
\`\`\`

## 2. Configure Environment Variables

Create a \`.env\` file with:

\`\`\`bash
EXA_API_KEY=your_key_here
META_ACCESS_TOKEN=your_token_here  # MCP da Meta
META_AD_ACCOUNT_ID=act_...         # MCP da Meta
META_PIXEL_ID=your_pixel_id_here   # Optional
\`\`\`

## 3. Add to .mcp.json

\`\`\`javascript
const { generateMcpConfig } = require('./squads/media-buyer-squad/mcp');
const config = generateMcpConfig({ squadDir: 'squads/media-buyer-squad' });
// Grave em .mcp.json. As chaves ficam como \${VARIAVEL} e são lidas do ambiente.
\`\`\`

Or manually add to your \`.mcp.json\`:

\`\`\`json
{
  "mcpServers": {
    "exa": {
      "command": "npx",
      "args": ["-y", "exa-mcp-server"],
      "env": { "EXA_API_KEY": "\${EXA_API_KEY}" }
    },
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    }
  }
}
\`\`\`

## 4. Verify Installation

\`\`\`bash
# Start Claude Code and check MCP servers
# Look for exa and context7 in the MCP panel
\`\`\`

## MCP Tools by Agent

| Agent | MCP Servers | Primary Tools |
|-------|-------------|---------------|
| @ad-midas | exa, context7, playwright | web_search, query-docs, browser_* |
| @performance-analyst | exa, context7 | company_research, query-docs |
| @creative-analyst | exa, context7, playwright | competitor_finder, browser_snapshot |
| @pixel-specialist | meta-pixel | get_pixel_info, get_emq_score |

## Troubleshooting

1. **EXA not connecting**: Verify EXA_API_KEY is set correctly
2. **Playwright errors**: Run \`npx playwright install\` to install browsers
3. **Meta Pixel errors**: Verify access token has correct permissions

`;
}

module.exports = {
  generateMcpConfig,
  getAvailableTools,
  validateMcpConfig,
  getEnvTemplate,
  getSetupInstructions
};
