# Azure & Bloom

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-SDK_v18-635BFF?logo=stripe&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-433E38?logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D-000000?logo=threedotjs&logoColor=white)

Azure & Bloom is a Next.js 15 e-commerce platform for eco-friendly swimwear, beauty products, and local Costa Rican artisan accessories sourced from Palmares. It features server-rendered product catalogs powered by the Stripe API, client-side cart persistence with Zustand, Stripe Checkout payments, and an interactive Three.js 3D virtual mannequin ("Maniquí virtual").

## Features

- **Storefront & Product Catalog** — Products are fetched directly from Stripe via server components, split between the main eco-friendly swimwear/beauty lines and local artisan goods ("Artesanos"), with responsive grids, search filtering, and dynamic product detail views.
- **Shopping Cart** — Client-side cart state managed with Zustand, persisted across sessions.
- **Checkout & Payments** — A server action (`checkoutAction`) converts cart items into a hosted Stripe Checkout Session (card + PayPal, CRC currency, configured shipping rate).
- **3D Virtual Mannequin** — Interactive character visualization at `/model` that lets users inspect and adjust body proportions in real time, using Three.js, morph target configs (`femaleconfig.json`), and skinned mesh assets in `public/models/skinned/`.
- **Design System** — Tailwind CSS v4 with a custom oklch palette exposed through `paleta`/`nopaleta` utility classes, plus shared UI components (Radix Slot, Heroicons, Lucide).

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | ![Next.js](https://img.shields.io/badge/-Next.js_15-000000?style=flat-square&logo=nextdotjs) (App Router), ![React](https://img.shields.io/badge/-React_19-20232A?style=flat-square&logo=react) |
| Language | ![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| Styling | ![Tailwind CSS](https://img.shields.io/badge/-Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white), `tw-animate-css` |
| Payments | ![Stripe](https://img.shields.io/badge/-Stripe_SDK_v18-635BFF?style=flat-square&logo=stripe&logoColor=white) |
| State | Zustand 5 |
| 3D | ![Three.js](https://img.shields.io/badge/-Three.js-000000?style=flat-square&logo=threedotjs), `@react-three/fiber`, `@react-three/drei` |

## Project Structure

```text
app/
├── page.tsx            # Home page / storefront (server-fetches Stripe products)
├── layout.tsx          # Root layout with navbar
├── Artesanos/          # Local artisan accessories catalog
├── products/           # Product listing & detail views
├── checkout/           # Checkout page + checkoutAction server action
├── success/            # Post-payment success page
└── model/              # 3D virtual mannequin page
components/             # Navbar, carousel, shared UI
lib/stripe.ts           # Stripe client singleton
store/cart-store.ts     # Zustand cart store
public/models/          # Skinned mesh assets for the mannequin
```

## Getting Started

### Prerequisites

- ![Node.js](https://img.shields.io/badge/-Node.js_20+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
- A Stripe account with products/prices configured and a shipping rate created

### Environment Variables

Create a `.env.local` file:

```bash
STRIPE_SECRET_KEY=sk_test_...               # Used by lib/stripe.ts
NEXT_PUBLIC_BASE_URL=http://localhost:3000   # Used for checkout success/cancel URLs
```

> [!NOTE]
> The checkout action references a hardcoded Stripe shipping rate ID (`shr_...`) in `app/checkout/checkout-action.ts` — update it to match your own Stripe shipping rate.

### Install & Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |

## Architecture

The catalog and checkout run server-side through the Stripe SDK, while cart state, the carousel, and the Three.js mannequin run client-side.

## Deployment

Deploy on ![Vercel](https://img.shields.io/badge/-Vercel-000000?style=flat-square&logo=vercel) and set `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_BASE_URL` in the project environment variables.


