---
task_name: Compile World Bible
status: active
responsible_executor: "@world-builder"
execution_type: Hybrid
input: |
  - current romantasia project context
  - latest brief, outline or manuscript slice relevant to compile-world-bible
  - explicit success criteria for this session
output: |
  - world bible
  - next action recorded for the writer or chief
action_items:
  - load the command context and any referenced support artifacts
  - execute the core objective of compile-world-bible without mixing phases
  - record a concrete handoff or next-session note
acceptance_criteria:
  - the main artifact for compile-world-bible is produced or updated
  - the output is specific enough to guide the next session without ambiguity
  - any required supporting references were consulted before finalizing
---

# Task: Compile World Bible

## Purpose

Consolidate the world decisions into one reusable source of truth.

## Recommended Assets

- templates/book-bible-tmpl.md
- data/world-bible-schema.md

## Execution Flow

1. Load the current state of the book, scene or supporting artifact.
2. Identify the smallest useful unit of progress for this command.
3. Produce or update the requested artifact.
4. Leave one explicit next action so the writer can continue without re-planning.

## Done When

- The artifact is usable in the next pipeline step.
- The output names the phase it belongs to: architecture, draft or revision.
- The next handoff is explicit.
