# Liquor Garden — Next.js static website

A responsive, informational business website for Liquor Garden in Urbandale, Iowa.

## Before publishing
- Confirm the business phone number and street address.
- Confirm current store hours; this starter intentionally says to call for today's hours because public listings conflict.
- Replace stock photography with store-owned photos if available.
- Confirm that the business approves the copy and branding.
- This is an informational website, not an online alcohol sales or delivery system.

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## Build for Cloudflare Pages
This project uses Next.js static export (`output: "export"`). Build with:
`npm run build`

The deployable static website is generated in `out/`.

## Deploy using Cloudflare Pages + GitHub
1. In Cloudflare Dashboard, open Workers & Pages → Create application → Pages → Connect to Git.
2. Select the `liquor-garden-website` repository.
3. Set Framework preset to **Next.js (Static HTML Export)**.
4. Build command: `npx next build`
5. Build output directory: `out`
6. Deploy. Cloudflare will assign a free `*.pages.dev` address.

## Free site address
Choose a project name such as `liquor-garden-urbandale`. If that Pages project name is available, the site address will be:
`https://liquor-garden-urbandale.pages.dev`

The address is not reserved until the project is created in Cloudflare.

## Editing
- Main page content and category cards: `app/page.tsx`
- Colors, layout, and responsive styling: `app/globals.css`
- SEO title and description: `app/layout.tsx`
