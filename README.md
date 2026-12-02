# s3-team-pawerpoint · Section 3
CampusEats for IIUM: one app, every member's shop.
Live: https://campuseats-2428591.web.app

## Members
| Matric  | Role       | Shop                | Feature            | Branch          | Folder               |
|---------|------------|---------------------|--------------------|-----------------|----------------------|
| 2428591 | Setup lead | Kafe Mahallah IMAN  | Filter by category | feature-filter  | src/components/MenuList.jsx |

## Features
| Feature | Problem it solves (who it helps) | Screen / route | Firestore data | Offline strategy |
|---------|----------------------------------|----------------|----------------|------------------|
| Ratings | Students can't tell which stall is good | /shop/:id (stars) | reviews | Stale-While-Revalidate |

## Run it
1. git clone <repo URL> && cd s1-team-rahmah
2. npm install
3. Create .env.local with the VITE_FIREBASE_* keys (from the group chat, never on GitHub)
4. npm run dev

## Test accounts (for the demo; passwords shared privately)
| Role    | Email                   |
|---------|-------------------------|
| Admin   | admin@test.com          |
| Vendor  | vendor-2416464@test.com |
| Student | student@test.com        |

## Tech
React 19 + Vite · React Router · Context API · Firebase Auth, Firestore, Hosting · vite-plugin-pwa (Workbox)

## Releases
- v1.0 (13 Dec): every shop + every feature (screen, data, rule)
- v1.1 (27 Dec): installable, every feature works offline

## AI use
See AI_USAGE.md (each member logs their own entries under their matric).

<!-- Rules: every member's matric must be in the Members table (the status check reads it).
     Matric numbers and test emails only: no names, phone numbers, real emails or passwords. -->
