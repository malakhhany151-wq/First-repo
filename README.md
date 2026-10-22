# Clothes Bridge

Clothes Bridge is a React application for browsing clothing, managing a cart, placing demo orders, submitting donations, and viewing partner charities.

## Run locally

1. Install dependencies with `npm install`.
2. Start the Vite development server with `npm run dev`.
3. Open the local URL printed by Vite.

The support chat uses a built-in Arabic/English website guide. Replies are selected locally from the user's question; no AI service, API key, or chat backend is required.

Create a production build with `npm run build` and preview it with `npm run preview`.

The existing `.html` URLs are kept as lightweight React entry points, so links and bookmarks such as `productes.html` and `profile.html` continue to work.

## Project structure

- `src/components/` contains shared navigation, footer, product, cart, and modal components.
- `src/pages/` contains the React page components.
- `src/data/` contains product catalog data.
- `src/services/` contains authentication and account persistence.
- `src/styles/` contains app-specific styles.
- `images/` contains the product and hero image assets.

Cart, authentication, orders, and donation data are stored in browser local storage. Checkout is a demo flow and does not process real payments.
