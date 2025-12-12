# Butane Inventory — Riders (Offline-ready)

This is a client-side web app (single-page) that replicates the original Butane Inventory calculator with one added feature:
**Riders** — you can add multiple riders (Rider 1, Rider 2, etc.), and each rider maintains separate inventory inputs and expenses in browser `localStorage`.

## Files
- `index.html` — main application (HTML + CSS + JS)
- `sw.js` — simple service worker for caching (registers when served over `https` or `http://localhost`)
- `README.md` — this file
- `LICENSE` — MIT

## How to test locally (recommended for service worker to register)
1. Unzip the repository.
2. From the project folder run:
   ```
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.
3. Click **+ Add Rider** to create a rider, enter inventory values and expenses, then click **Save Rider Data**.
4. Switch riders using the dropdown. Export data using the Export button.

## Notes
- All data is stored locally in the browser's `localStorage` under the key `butane_riders_v1`.
- The service worker is simple and intended for lightweight offline caching; for production, extend cache rules and add proper versioning.
- To upload to GitHub: create a new repository and upload the contents of this zip, or push via `git`.

## License
MIT
