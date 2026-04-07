# AI Test Platform Architecture

## Overview
This repository supports a polyglot architecture:
- Python core: orchestration, execution, assertion, scoring, telemetry.
- TypeScript agents: UI (Playwright) and API slip, with HTTP entrypoint.
- YAML/JSON intents and test datasets.

## Layered design
- `core/`: business layers.
- `agents-ts/`: agent and server.
- `runner/`: orchestrator entrypoint.
- `configs/`: environment values.
- `intents/`: scenario definitions.
- `test_data/`: data fixtures.
- `reports/`: results and telemetry (runtime output).

## Extensibility
- Add domain-specific intent files under `intents/`.
- Extend `core/execution` with real driver plumbing.
- Add scoring strategies under `core/scoring`.
- Add more agents under `agents-ts/ui|api`.
