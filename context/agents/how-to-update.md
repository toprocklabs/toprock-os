# How to update context

- **Owner:** Austin Truong
- **Last updated:** 2026-12-24
- **Purpose:** How an agent proposes a change to these files.

GitHub is the source of truth. The CRM page is read-only. Agents do not edit these files in the CRM.

## Steps

1. Read `context/README.md` and the file you want to change.
2. Add the new fact. Do not rewrite history or delete a decision.
3. Keep the header: title, owner, last updated, and what the file is for.
4. Put no passwords, tokens, or private personal details in the file.
5. Open a pull request against `toprocklabs/toprock-os`.
6. Do not merge. Austin reviews.

## What belongs here

- Company instructions, context, strategy, and agent training.
- Client background that stays useful after a sprint ends.

## What does not belong here

- Contact records. Those stay in the CRM.
- Deal stages and values. Those stay in the CRM.
- A client's current open items. Those stay in the Project Hub.
- Skills. Those stay in `toprocklabs/toprock-labs-ai-skills`.
- Secrets.

## After merge

The CRM and the MCP read tools serve the markdown that shipped with the deployment. A merged change is not visible in the CRM until that deployment includes it. Do not deploy unless Austin asks.
