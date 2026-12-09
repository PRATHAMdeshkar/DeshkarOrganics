# Deshkar's Organics

## Run it
Needs Node.js 20.19 or newer.

    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    npm run dev

Open the address it prints. To test on your phone (same Wi-Fi): `npm run dev -- --host`.
For hosting: `npm run build`, then upload the `dist` folder (Netlify, Vercel, etc.).

## Libraries
react, react-dom, react-icons, @svg-maps/india, and vite with @vitejs/plugin-react.

## Where to change things
- Photos: `public/images/` (see PUT_PHOTOS_HERE.txt)
- Name, phone, email, map link: `src/data/site.js`
- Season calendar text and photos: `src/data/season.js`
- Product icons: `src/components/ProductIcon.jsx`
- Colours: top of `src/styles.css`

## Supabase
Required for unavailable product cards: the deployed `get-products` function must
return both available and unavailable products. Redeploy the version in
`supabase/functions/get-products` so it does not filter with
`.eq("is_available", true)`.

Optional: `supabase/functions/create-order` marks demo orders as PAID_DEMO and
ignores unexpected fields. Without it, orders show "Payment pending".

    npx supabase login
    npx supabase functions deploy get-products --project-ref ccdpaoojtqwuoyhajvkh
    npx supabase functions deploy create-order --project-ref ccdpaoojtqwuoyhajvkh

If your functions currently run without a key, add `--no-verify-jwt` to keep it so.
To move orders along, edit `order_status` in the Supabase table editor:
NEW, CONFIRMED, PACKED, SHIPPED, DELIVERED or CANCELLED.

## Before real customers
- Replace the simulated payment page with a real gateway.
- Add OTP verification to order tracking: today anyone who knows a phone number can
  see that number's orders. The limits on the page do not protect the API itself.
- Confirm your organic certification status, and the April chemical spray.
- Check the India map outline on the Sourcing page.
- Add privacy, refund and contact details.

## Credits
Map data: MapSVG via @svg-maps/india (CC BY 4.0).
Season calendar reference photos: Wikimedia Commons, linked on each photo.
