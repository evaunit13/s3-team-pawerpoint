## AI Usage Log

### 2425961 — Mohammad Johan Hakimi Bin Arsad
- **Tool:** Gemini
- **Feature:** Vendor ratings & reviews (`src/features/reviews`)
- **How AI was used:** Used Gemini to design and scaffold the `src/features/reviews` feature module (`reviewService.js`, `VendorReviews.jsx`, `ReviewFormModal.jsx`, and `reviews.css`), configure `localStorage` Stale-While-Revalidate offline caching, and write Firestore security rules for the `reviews` collection.
- **Verification:** Integrated components into `VendorPage.jsx` and `OrdersPage.jsx`, verified Firestore rule syntax, and tested locally using `npm run dev`.