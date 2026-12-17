# s3-team-pawerpoint · Section 3
CampusEats for IIUM: one app, every member's shop.
Live: https://s3-team-pawerpoint.web.app

## Members
| Matric | Role | Shop | Feature | Branch | Folder |
|--------|------|------|---------|--------|--------|
| 2428591 | Setup lead | Kafe Mahallah IMAN | Filter by category | feature-filter | src/components/MenuList.jsx |
| 2427845 | Member | Richiamo Coffee IIUM | Surplus food share | feature-surplus | src/features/surplus |
| 2414587 | Member | Faiq's Kitchen | Shop & menu data | feature-queue-estimator | public/api/vendors.json |
| 2425961 | Member | Kafe Joe the Star | Vendor ratings & reviews | feature-reviews | src/features/reviews |
| 2424487 | Member | Ipan's Shop | Favourites | shop-2424487 | src/features/favourites |

## Features
| Feature | Problem it solves (who it helps) | Screen / route | Firestore data | Offline strategy |
|---------|----------------------------------|----------------|----------------|------------------|
| Filter by category | Students can quickly narrow menu items by category | /vendor/:id | vendors/{id}/menu | Stale-While-Revalidate |
| Surplus food share | Lets vendors list leftover food before closing so asnaf and students can claim it free or cheap | /vendor/:id, /surplus | surplus | Stale-While-Revalidate |
| Favourites | Lets students save and quickly reopen favourite shops or menu items across sessions | `/favourites`, `/vendor/:id` | `users/{uid}/favourites` | Stale-While-Revalidate |
| Vendor ratings & reviews | Lets students view stall ratings and rate completed orders | /vendor/:id, /orders | reviews | Stale-While-Revalidate |
| Queue & wait time estimator | Helps students check active order counts, estimated prep wait times, and rush levels before ordering or heading to a stall | `/queue`, `/vendor/:id` | `orders` (`vendorId`, `status`), `vendors` | Stale-While-Revalidate |

## Run it
1. git clone https://github.com/evaunit13/s3-team-pawerpoint.git && cd s3-team-pawerpoint
2. npm install
3. Create .env.local with the VITE_FIREBASE_* keys (from the group chat, never on GitHub)
4. npm run dev

## Test accounts (for the demo; passwords shared privately)
| Role    | Email                   |Password|
|---------|-------------------------|--------|
| Admin   | admin@test.com          | 123456 |
| Vendor  | vendor@test.com         |        |
| Student | student@test.com        |        |

## Tech
React 19 + Vite · React Router · Context API · Firebase Auth, Firestore, Hosting · vite-plugin-pwa (Workbox)

## Releases
- v1.0 (13 Dec): every shop + every feature (screen, data, rule)
- v1.1 (27 Dec): installable, every feature works offline

## AI use
See AI_USAGE.md (each member logs their own entries under their matric).

<!-- Rules: every member's matric must be in the Members table (the status check reads it).
     Matric numbers and test emails only: no names, phone numbers, real emails or passwords. -->