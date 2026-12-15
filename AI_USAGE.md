# AI Usage Log

Each member logs their own weekly AI usage under their matric number.

## 2427845

- **Week 9**: Asked AI to help verify the `vendors.json` schema and matric prefix rules before opening my `shop-2427845` pull request. Checked the JSON formatting and menu prices myself to match Richiamo Coffee IIUM Gombak.
- **Week 10**: Asked AI for guidance on structuring the `surplus` Firestore CRUD service, `onSnapshot` custom hook cleanup, and security rule checks using `shopOwner(shopId)`. Adjusted the rule so each student can only claim 1 portion per listing (`claimedBy`) and removed `orderBy` from the `where` query so it works without extra composite indexes.

## 2425961

- **Week 10**: Used Gemini to design and scaffold the `src/features/reviews` feature module (`reviewService.js`, `VendorReviews.jsx`, `ReviewFormModal.jsx`, and `reviews.css`), configure `localStorage` Stale-While-Revalidate offline caching, and write Firestore security rules for the `reviews` collection. Integrated components into `VendorPage.jsx` and `OrdersPage.jsx`, verified Firestore rule syntax, and tested locally using `npm run dev`.