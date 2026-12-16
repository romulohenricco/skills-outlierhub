---
task_name: Book Status
status: active
responsible_executor: "@romantasia-chief"
execution_type: Hybrid
input: |
  - current romantasia project context
  - latest brief, outline or manuscript slice relevant to book-status
  - explicit success criteria for this session
output: |
  - book status dashboard
  - next action recorded for the writer or chief
action_items:
  - load the command context and any referenced support artifacts
  - execute the core objective of book-status without mixing phases
  - record a concrete handoff or next-session note
acceptance_criteria:
  - the main artifact for book-status is produced or updated
  - the output is specific enough to guide the next session without ambiguity
  - any required supporting references were consulted before finalizing
---

# Task: Book Status

## Purpose

Summarize progress, blockers and next milestone for the book.

## Recommended Assets

- templates/book-bible-tmpl.md
- checklists/revision-readiness-checklist.md

## Execution Flow

1. Load the current state of the book, scene or supporting artifact.
2. Identify the smallest useful unit of progress for this command.
3. Produce or update the requested artifact.
4. Leave one explicit next action so the writer can continue without re-planning.

## Done When

- The artifact is usable in the next pipeline step.
- The output names the phase it belongs to: architecture, draft or revision.
- The next handoff is explicit.
