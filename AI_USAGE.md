# AI Usage Log

Each member logs their own weekly AI usage under their matric number.

## 2427845

- **Week 9**: Asked AI to help verify the `vendors.json` schema and matric prefix rules before opening my `shop-2427845` pull request. Checked the JSON formatting and menu prices myself to match Richiamo Coffee IIUM Gombak.
- **Week 10**: Asked AI for guidance on structuring the `surplus` Firestore CRUD service, `onSnapshot` custom hook cleanup, and security rule checks using `shopOwner(shopId)`. Adjusted the rule so each student can only claim 1 portion per listing (`claimedBy`) and removed `orderBy` from the `where` query so it works without extra composite indexes.

## 2425961

- **Week 10**: Used Gemini to design and scaffold the `src/features/reviews` feature module (`reviewService.js`, `VendorReviews.jsx`, `ReviewFormModal.jsx`, and `reviews.css`), configure `localStorage` Stale-While-Revalidate offline caching, and write Firestore security rules for the `reviews` collection. Integrated components into `VendorPage.jsx` and `OrdersPage.jsx`, verified Firestore rule syntax, and tested locally using `npm run dev`.

## 2424487

- **Week 9:** Asked AI to double-check the `vendors.json` entry structure and matric prefix rules before submitting Ipan's Shop on `shop-2424487`. Verified the menu items, prices, and formatting myself to match the CampusEats schema.
- **Week 10:** Asked AI for guidance on structuring the `favourites` Firestore service (`src/services/favourites.js`), `onSnapshot` hook cleanup, and wiring `FavouriteButton` into `OrdersPage.jsx` and `MenuItemCard.jsx`. Organized the module under `src/features/favourites`, updated it so users can save items and past orders across any vendor rather than a single shop, and tested the `/favourites` route and offline fallback myself.

## 2414587

- **Week 9**: Asked AI to verify the `vendors.json` schema and `2414587` matric ID prefix rules before opening my `shop-2414587` pull request. Checked the JSON commas, menu items, and availability flags for Faiq's Kitchen myself and ran `npm run dev`.
- **Week 10–12**: Asked AI for guidance on scaffolding `src/features/queue` (`QueueEstimator.jsx`, `QueuePage.jsx`, `useQueueEstimate.js`, `index.js`), `onSnapshot` unsubscribe cleanup, and wiring `/queue` in `src/App.jsx`. Adjusted the active-order status filter and rush-load simulation myself, added `2414587` owner headers and Firestore rule/offline integration notes, and ran `npm run test` and `npm run build` before opening the PR.