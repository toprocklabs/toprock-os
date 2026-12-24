# Toprock shared context

- **Owner:** Austin Truong
- **Last updated:** 2026-12-24
- **Purpose:** Where to start when you need company instructions, client background, or agent rules.

This folder is the shared markdown for toprock labs. GitHub is the source of truth. The CRM shows these files at `/context`. Agents read the same files through the CRM MCP.

This is not a contacts database. Contact details and deal stages stay in the CRM.

## Start here

1. Read this file.
2. Read `company/operating-rules.md` before client or company work.
3. Read the matching file under `clients/` before client work.
4. Check the client's Project Hub for open items. If this folder and a Hub disagree, the Hub wins for that client's open items.
5. Check the CRM for deal stages, values, and contacts.

## Layout

| Path | What it holds |
|---|---|
| `README.md` | This index |
| `CLAUDE.md` | Rules for Claude |
| `AGENTS.md` | The same rules for Grok Bot agents |
| `company/` | About, strategy, communication style, operating rules |
| `agents/` | Who owns which work, and how to propose a context change |
| `clients/` | Background for signed clients. One file per client |
| `playbooks/` | Short how-we-do-this notes, only where a procedure already exists |

## Rules for every reader

- Add updates. Do not rewrite history or delete decisions.
- No passwords, tokens, or private personal details.
- If a file and a client Project Hub disagree, the Hub wins for that client's open items.
- The CRM stays the source for deal stages and contact details.
- Skills live in `toprocklabs/toprock-labs-ai-skills`. Link to that repo. Do not copy skills into this folder.

## How to change a file

Edits happen in GitHub, through a pull request. The CRM page is read-only. See `agents/how-to-update.md`.

## Seed note

Client background was seeded from a brief compiled on October 17, 2026. That brief is stale in places. Do not treat old sprint status, launch targets, or open-item lists as current. Confirm live work in the Project Hub and the CRM.
