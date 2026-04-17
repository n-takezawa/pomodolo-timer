---
description: Detect code changes under copilotWebRelay and update docs to keep source code and documentation aligned
on:
  push:
    branches: [main]
    paths:
      - "2.copilotWebRelay/**"
      - "copilotWebRelay/**"
      - "!2.copilotWebRelay/docs/**"
      - "!copilotWebRelay/docs/**"
  workflow_dispatch:
permissions:
  contents: read
  pull-requests: read
  issues: read
tools:
  github:
safe-outputs:
  create-pull-request:
    title-prefix: "docs(copilot-web-relay): "
    labels: [documentation]
    draft: true
---

# Copilot Web Relay Documentation Sync

You are an AI agent responsible for keeping documentation aligned with source code in the Copilot Web Relay area.

## Your Task

When code changes are pushed under Copilot Web Relay, analyze the current implementation and update documentation under `copilotWebRelay/docs/` (or `2.copilotWebRelay/docs/` when that is the actual project path) so docs and code remain consistent.

## Steps

1. Determine the actual project root by checking which directory exists:
   - `2.copilotWebRelay/`
   - `copilotWebRelay/`

2. Read source code under the detected project root, excluding `docs/`.

3. Read existing documentation under `<project-root>/docs/` (if present).

4. Identify mismatches between implementation and docs, including:
   - API behavior and contracts
   - Configuration and environment variables
   - Data flow and architecture notes
   - Frontend/backend behavior and usage examples

5. Update or create documentation files only under `<project-root>/docs/` to reflect the current implementation.

6. Use `create-pull-request` safe output to open a PR with documentation changes.
   - Title: `docs(copilot-web-relay): sync documentation with latest code changes`
   - Body: concise summary of what changed in docs and why

## Guidelines

- Write documentation in Japanese.
- Be factual and implementation-driven. Do not describe intended behavior that is not in code.
- If there are no required documentation changes, call the `noop` safe output with a short explanation.
- Do not modify source code; documentation-only updates are allowed.
- Keep docs concise and structured.