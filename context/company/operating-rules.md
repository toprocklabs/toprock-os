# Operating rules

- **Owner:** Austin Truong
- **Last updated:** 2026-12-24
- **Purpose:** Rules agents must follow on client and company work.

These rules come from the October 17, 2026 builder brief. They are standing rules, not sprint status.

## Ground rules for building

1. **Nothing reaches a client's real address untested.** Every client has a live site and a staging/preview copy. Build and verify on staging first. This is a promise made in writing to multiple clients.
2. **Use the client's words.** When a client renames something ("Course" vs "Class", "Request Service" vs "Repair Intake", "Expedited" vs "Rush"), the software adopts their vocabulary everywhere. Don't change URLs when relabeling, so links already in customers' inboxes keep working.
3. **Never invent content.** No fake testimonials, made-up stats, placeholder phone numbers, or claims the client hasn't made. Vital Alignments had invented reviews that had to be pulled. Don't repeat that.
4. **Passwords and secrets never go in docs, commits, or chat.** Hubs list which accounts exist and who owns them; credentials are shared separately.
5. **Mountain time everywhere.** Two clients hit "booked at 6:44 PM shows as tomorrow" bugs. All dates and times display in America/Denver.
6. **Sprint/Round logs use permanent IDs** (SP5-03, R11-02, OI-14). IDs are never reused. New sprint sections go on top. Write log entries in plain English for a non-technical owner: what changed and why it matters to them.
7. **Clients own their stuff.** Domain stays in the client's name; code, data, and accounts are theirs once paid. Toprock usually hosts on Vercel.
8. **Human-gated client contact.** Don't email or message clients directly. Draft it; Austin or Justin sends.
9. **Flag scope creep.** If a request goes beyond what was agreed, flag it so Austin can quote it first ("We will tell you before anything costs extra").

## Standard stack

What Toprock usually builds with, as of the October 17, 2026 brief:

- Next.js apps, hosted on Vercel (live + staging environments)
- Neon Postgres for data
- Stripe for card payments
- Resend for transactional email (shared Toprock team for low-volume sites; dedicated team for high-volume clients). Send from a subdomain where possible, scope API keys per domain.
- MailerLite for newsletters
- Custom admin panels so owners edit their own content
- GitHub org: `toprocklabs`

## Sources of truth

- Project Hub Google Doc: links, open items, and decisions for that client.
- CRM: deal stages, values, and contacts.
- This folder: shared background and rules.
- If this folder and a Hub disagree, the Hub wins for that client's open items.
- If something isn't written down anywhere, ask Austin or Justin rather than guessing.

## Context files

- Read `context/README.md` before client or company work.
- Add updates. Do not rewrite history or delete decisions.
- No passwords, tokens, or private personal details.
