# Apple for You | iPhone storefront demo

Isolated, dependency-free storefront inspired by the owner's LeHart storefront pattern. This is a rebuild for a demonstration, not a fork of LeHart production. No source credentials, live stock, customer data, prices, order history or backend configuration were copied. It supports 24 Apple models, configurable new and pre-owned sample variants, cart, simulated order confirmation and browser-local demo admin.

## Run and host
Serve the project root as static files (for example, `python3 -m http.server 8000`). To host it on a new Vercel project, import this repository using the Other framework, project root as output, and no environment variables, database, payment provider, build, or install command. The web routes use hashes, so no redirects are required. Configure platform deployment protection if sharing restrictions matter; noindex is not access control.

The shop’s name and blue palette are taken from the reference supplied for this demo. The Apple company logo is not used as the shop logo. Prices are fictional INR amounts for a Hyderabad storefront, not a price list. The demo admin has no production sign-in and is intentionally not a production tool. Mock orders are stored in the current browser only, persist on refresh, and are never visible to another browser or sent to a server. Avoid entering actual customer data anywhere.

## Images and data
All product quantities, prices and conditions are fictional demo values. All 24 models use documented representative photographs with linked source and licence in Photo credits. The Christmas cityscape is campaign artwork, not a phone image.

## Storefront navigation and motion
The KPHB homepage features new devices, pre-owned devices, repair and accessories. Service and accessories are informational in this demo; no forms submit. Catalogue prices are fictional. The hero uses LeHart-style directional slides and six-second auto-advance, with pause, arrows, slide controls and reduced-motion handling. Page entrances and card hover follow the reference timing.

## India admin walkthrough

Open `/#admin` and use the demo-only password `AppleDemo@2026`. The 31-section navigation follows the owner's LeHart admin (Operations, Email marketing, Shop setup). This is a browser simulation, not the production LeHart backend. Staged feature workflows are intentionally isolated: no provider connections, staff identity creation, sends, fulfilment, payments, invoices, or live sync. Checkout orders from the same browser appear in Orders; admin-only product and content edits stay in this sandbox. To clear those simulated records, use Settings → Reset demo and type RESET. Logout locks the demo view on the current tab. Do not use the shared demo gate to protect real data.
