# The Scuba Dive (Riverton, UT)

- **Owner:** Austin Truong
- **Last updated:** 2026-12-24
- **Purpose:** Background for The Scuba Dive. Not current sprint status.

CRM account name: Scuba Dive Utah. Also referred to as Scuba Discoveries, scubadiveriverton.com, and the "scuba dive riverton" repo.

This file was seeded from a brief compiled on October 17, 2026. Current open items, sprint status, and launch state live in the Project Hub. Deal stage and contacts live in the CRM.

## People named in the October brief

These names are background, not a contact record. Use the CRM for current contact details.

- **Kate** — operations, day-to-day lead, does most testing
- **Preston** — owner-side decision maker; gear service questions route to him
- **Al** — retail / front of house
- Alex (Preston's wife) handles their social media
- The Hub notes a **Jeff** tied to the Pacific Scuba Repair Google account

Hub named in the brief: "Toprock Labs & Scuba Dive + Pacific Scuba Repair — Project Hub"

## Their business

Classes are a loss-leader that funnels students into gear sales, so booking infrastructure is tied to revenue. **Lightspeed** is their POS and source of truth for inventory, customers, and sales. They previously ran through **Rent It Biz (RentABiz)** and were replacing it piece by piece.

Vocabulary they use: **a Course is what they teach; a Class is one dated run of it.**

## Links named in the October brief

- Live site: scubadiveriverton.com (admin at /admin — changes go public immediately)
- Staging: thescubadive-staging.vercel.app
- Domain registrar: HostGator (owned by Kate). Hosting moved to Toprock/Vercel.

Confirm live URLs in the Hub before using them.

## Decisions to respect

These were recorded as decisions in the October brief. Confirm in the Hub if a later decision replaced them.

- Scuba Dive and Pacific stay separate brands; a Service page links across.
- No eLearning at launch.
- "Archived" and "Complete" are flags separate from booking status, so marking one can never free a spot on a full class.
- Posting online sales into Lightspeed automatically was deferred on purpose (September 3 decision: a mistake there touches real customer/sales history).
- No prices shown in the rental flow. Payment is rung up in Lightspeed.
- Gear goes on a rental only by scanned/typed barcode/SKU, never by picking a size tile.
- No certification required to rent.
- Barcode scanners append a `~` to every code; strip it.
- Late returns: they do not do extensions. They leave it marked late, call the customer, and charge later.
- Rentals board colors: green = out, yellow = late, red = partly returned.

## Historical ship notes from the October brief

These are history, not current work:

- New site live August 1, 2026 (nav: Courses, Rentals, Trips, Shop, Contact)
- September 3, 2026: course booking + Stripe card payments live on their own site
- Two signed SOWs in April 2026 (The Scuba Dive + Pacific Scuba Repair). The brief later described a ~$195/mo operational retainer. Confirm current terms in the signed SOW and the CRM. Do not treat that figure as a current quote.

## Current work

Not written down here. Read the Project Hub. Do not treat Sprint 5 notes from October 2026 as the current sprint.
