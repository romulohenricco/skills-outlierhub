/**
 * @megabrain/media-buyer-squad - Type Definitions
 */

export interface Agent {
  id: string;
  name: string;
  icon: string;
  archetype: string;
  role: 'Lead' | 'Specialist';
  activation: string;
  load: () => string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'diagnostic' | 'generative' | 'optimization' | 'strategic' | 'automation';
  location: string;
  description: string;
  version: string;
  activation_command: string;
  frameworks: Framework[];
  agents: {
    primary: string[];
    consumers: string[];
  };
  triggers: {
    semantic: string[];
    metric?: string[];
  };
  token_estimate: string;
}

export interface Framework {
  name: string;
  expert: string;
  weight: number;
}

export interface Expert {
  name: string;
  frameworks: number;
  weight: number;
  specialties: string[];
}

export interface RouteResult {
  skill: string | null;
  agent: string;
  confidence: number;
  priority?: number;
  fallback?: boolean;
}

export interface McpServerConfig {
  description: string;
  command?: string;
  args?: string[];
  env?: Record<string, string>;
  custom?: boolean;
  status?: string;
}

export interface McpConfig {
  required: Record<string, McpServerConfig>;
  optional: Record<string, McpServerConfig>;
  local: Record<string, McpServerConfig>;
}

export interface InstallResult {
  success: boolean;
  installedTo: string;
  agents: number;
  skills: number;
}

export interface SkillCategories {
  diagnostic: string[];
  generative: string[];
  optimization: string[];
  strategic: string[];
  automation: string[];
}

// Squad configuration from squad.yaml
export const squad: {
  name: string;
  version: string;
  description: string;
  author: {
    name: string;
    organization: string;
    base: string;
  };
  license: string;
  keywords: string[];
  squad: {
    id: string;
    icon: string;
    activation: string;
    lead: string;
    agents: Array<{
      id: string;
      name: string;
      icon: string;
      archetype: string;
      role: string;
      file: string;
      whenToUse: string;
    }>;
    collaboration: {
      handoff_rules: Array<{
        from: string;
        to: string;
        trigger: string;
      }>;
      workflow: Array<{
        step: number;
        agent: string;
        action: string;
        skill: string;
      }>;
    };
  };
  skills: Record<string, string[]>;
  expert_sources: Record<string, {
    frameworks: number;
    primary: string[];
  }>;
  dependencies: Record<string, string>;
};

// Skills registry from registry.yaml
export const registry: {
  metadata: {
    version: string;
    domain: string;
    squad: string;
    managed_by: string;
    created_at: string;
    updated_at: string;
    total_skills: number;
    total_frameworks: number;
    canonical_location: string;
  };
  experts: Record<string, {
    name: string;
    source: string;
    frameworks_count: number;
    weight: number;
    specialties: string[];
  }>;
  categories: Record<string, {
    description: string;
    skills_count: number;
    icon: string;
  }>;
  skills: Record<string, Skill>;
  agent_skills: Record<string, {
    role: string;
    primary_skills: string[];
    can_invoke?: string[];
    can_delegate?: string[];
    receives_escalations?: boolean;
    reports_to?: string;
  }>;
  statistics: {
    total_skills: number;
    by_category: Record<string, number>;
    total_frameworks: number;
    by_expert: Record<string, number>;
    total_token_estimate: string;
  };
};

// Skill router from router.yaml
export const router: {
  version: string;
  domain: string;
  squad: string;
  routing_config: {
    min_confidence: number;
    fallback_agent: string;
    fallback_action: string;
    log_all_routes: boolean;
    log_path: string;
    enable_metric_triggers: boolean;
    enable_skill_chains: boolean;
  };
  semantic_triggers: Record<string, Array<{
    id: string;
    patterns: string[];
    skill: string;
    agent: string;
    confidence: number;
    priority: number;
  }>>;
  metric_triggers: Record<string, Array<{
    id: string;
    condition: Record<string, any>;
    triggers: Array<{
      skill: string;
      action: string;
      priority: number;
    }>;
    urgency: string;
    escalate?: boolean;
    opportunity?: boolean;
  }>>;
  skill_chains: Record<string, {
    id: string;
    description: string;
    trigger: string;
    requires_approval?: boolean;
    schedule?: string;
    steps: Array<{
      order: number;
      skill: string;
      action: string;
      input?: string | string[];
      output?: string;
      delegate_to?: string;
      condition?: string;
      count?: number;
      decision_point?: {
        check?: string;
        question?: string;
        options?: string[];
        if_false?: {
          halt: boolean;
          message: string;
        };
      };
    }>;
  }>;
  priority_matrix: Record<number, string>;
  fallback_rules: {
    no_match: {
      action: string;
      agent: string;
      message: string;
    };
    low_confidence: {
      threshold: number;
      action: string;
      message: string;
    };
    multiple_matches: {
      action: string;
      message: string;
    };
  };
};

// Agent definitions
export const agents: Record<string, Agent>;

// Expert information
export const experts: Record<string, Expert>;

// Skill categories
export const skillCategories: SkillCategories;

// Functions
export function loadSkill(skillId: string): Skill & { content: string };
export function getSkillsByCategory(category: keyof SkillCategories): Array<{ id: string } & Partial<Skill>>;
export function routeIntent(userMessage: string): RouteResult;
export function getMcpConfig(): McpConfig;
export function install(targetPath: string): InstallResult;

// Utilities
export function loadYaml(relativePath: string): any;
export function loadMarkdown(relativePath: string): string;
export const PACKAGE_ROOT: string;

// Metadata
export const version: string;
export const name: string;
