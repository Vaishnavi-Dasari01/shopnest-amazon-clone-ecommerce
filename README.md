# ShopNest – E-commerce Storefront (Learning Project)

A small, original Amazon-style storefront demo built with React and Vite. It is intended as a learning starter project, not a production shopping site and not affiliated with Amazon.

## Features
- Responsive product listing with category filters and search
- Product detail pages using React Router
- Add to cart, update quantity, and remove items
- React Context API for shared cart state
- Cart saved in browser localStorage
- Demo checkout button (does not process payments)

## Not included
This starter does **not** include Firebase, Firestore, Firebase Authentication, Stripe, real orders, or a payment backend. Do not list those features on a resume unless you implement and test them yourself.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
1. Extract the ZIP.
2. Open the `shopnest-ecommerce` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Suggested learning order
1. `src/data.js` – product data
2. `src/components/ProductCard.jsx` – reusable product card
3. `src/pages/Home.jsx` – listing, search and filters
4. `src/context/CartContext.jsx` – Context API and cart state
5. `src/pages/Cart.jsx` – quantity updates and subtotal
6. `src/App.jsx` and `src/main.jsx` – routing and app setup

## Resume guidance
Use this as a **personal learning project** after you have run it, understood it, and made your own changes. Be clear that it is an Amazon-inspired demo and do not claim payment processing, cloud functions, authentication, or database integration because those are not implemented here.
