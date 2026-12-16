# Update Photo Lab Squad

**Task ID:** `update-photo-lab`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Update Photo Lab Squad |
| **status** | `pending` |
| **responsible_executor** | @squad-chief |
| **execution_type** | `Agent` |
| **input** | Update request (new tool, agent change, config update) |
| **output** | Updated squad files, CHANGELOG entry, version bump |
| **action_items** | 6 steps |
| **acceptance_criteria** | 4 criteria |

## Overview

Update the photo-lab squad when new tools are discovered, agents need modification,
or configuration changes are required. Follows safe update protocol with backup.

## Action Items

### Step 1: Identify Update Scope

Determine what needs updating:
- [ ] New tool to add (config.yaml tools section)
- [ ] Agent modification (agents/*.md)
- [ ] New task to add (tasks/*.md)
- [ ] Config change (config.yaml)
- [ ] Documentation update (README.md, ARCHITECTURE.md)

### Step 2: Backup Current State

- [ ] Note current version from config.yaml
- [ ] Review CHANGELOG.md for recent changes

### Step 3: Execute Update

- [ ] Make the requested changes
- [ ] Follow existing patterns and conventions
- [ ] If adding a tool: update config.yaml tools section + relevant agent tools list

### Step 4: Update Documentation

- [ ] Add entry to CHANGELOG.md with date, version, description
- [ ] Update README.md if capabilities changed
- [ ] Update ARCHITECTURE.md if data flow changed

### Step 5: Bump Version

- [ ] Increment version in config.yaml (patch for fixes, minor for features)

### Step 6: Validate

- [ ] Run `*validate-squad photo-lab` to verify integrity

## Acceptance Criteria

- [ ] **AC-1:** Changed files are syntactically valid (YAML parses, MD renders)
- [ ] **AC-2:** CHANGELOG.md has new entry
- [ ] **AC-3:** Version bumped in config.yaml
- [ ] **AC-4:** validate-squad passes

## Handoff

| Attribute | Value |
|-----------|-------|
| **Next Task** | None (terminal) |
| **Trigger** | Update complete and validated |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
