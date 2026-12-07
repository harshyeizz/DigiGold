# DigiGold — v0.1

A mobile-first personal digital-gold tracker prototype.

## Included in v0.1
- Responsive home screen
- Multi-provider selection: FamApp, Google Pay, PhonePe and Paytm
- Provider selections saved in this browser using localStorage
- PWA manifest and service worker for installability and basic offline caching

## Important limitations
- Provider selection is a personal note only; it does not connect to provider accounts.
- No automatic syncing, live gold prices, OTP login, cloud backup or account recovery is implemented.
- Browser localStorage is device/browser-specific. Clearing browser data or changing devices can remove saved selections.
- Never enter provider passwords or OTPs into DigiGold.
- Transaction tracking and P/L calculations will be added in later milestones. Any future market-price or valuation display must distinguish estimates from confirmed transaction data.

## Run and install
Host the folder on an HTTPS static host such as GitHub Pages. Open the published URL in Android Chrome, then use Chrome's menu to install or add DigiGold to the home screen. Service workers and PWA installation do not work reliably from a `file://` URL.

## Files
- `index.html` — app structure
- `style.css` — mobile-first styling
- `app.js` — provider selection and local persistence
- `manifest.json` — PWA metadata
- `sw.js` — offline app shell cache
