# How to read this context

- **Owner:** Austin Truong
- **Last updated:** 2026-12-24
- **Purpose:** Where humans and agents open these files.

## Humans

Sign in to the CRM and open `/context`. The page lists every markdown file in this folder and renders the one you pick. Edits happen in GitHub, not on that page.

## Agents with the repo

Read `context/README.md` first, then the file you need.

## Agents on the CRM MCP

Use the read-only tools:

- `list_context_files` — paths, titles, owners
- `get_context_file` — one file by path, for example `clients/coatary.md`

These tools do not write. They do not call GitHub. They read the markdown bundled with the CRM deployment.
