---
name: jmf-memory
description: >-
  Reads and updates persistent project memory in .agents/memory.md (Termux box IP,
  PM2 services, deployed bundle, architectural decisions, and gotchas). Use when
  starting unfamiliar tasks in this repo or after deployments, config changes,
  or recurring bugs.
---

# JMF Radio Memory Workflow

## Reading Memory
1. Read [.agents/memory.md](../../memory.md) before assuming anything about the Termux box IP, deployed bundle, or server layout.
2. Treat `memory.md` as a cache of facts; verify live state (SSH reachability, `git status`, `pm2 list`) before reporting current status.

## Updating Memory
Update [.agents/memory.md](../../memory.md) when any of the following happen:
- The Termux box DHCP IP changes.
- A new frontend bundle is deployed (`Last deployed bundle`, date, commit hash).
- A PM2 service is added, renamed, or removed.
- A non-obvious bug or environment gotcha is solved (e.g., PowerShell quoting, SW caching, Three.js coordinate constraints).

## Guidelines
- Keep entries concise, factual, and dated (`YYYY-MM-DD`).
- Never store passwords, API keys, `.env` values, or private tokens in `memory.md`.
