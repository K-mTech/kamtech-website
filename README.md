# KamTech website

A responsive company website for KamTech, built with Next.js, React, Tailwind CSS, Framer Motion and Lucide icons.

The site presents KamTech's software and technology services, use cases, project concepts, tools, delivery process and contact form. Project cards are explicitly marked as concepts; no client names, testimonials, contact details or business statistics have been invented.

## Features

- Responsive single-page site with mobile navigation and smooth section links.
- Accessible navigation, service cards, project filters and FAQ accordion.
- Lightweight scroll reveals and system-flow animation that respect reduced-motion preferences.
- Supplied KamTech logo used without changing its proportions.
- Search metadata, Open Graph/Twitter cards, robots rules, sitemap and organization structured data.
- Contact form validates input and prepares a request for WhatsApp or email. Visitors review and send it in their chosen app; no third-party form processor or backend is included.
- Render Blueprint configuration for a Node web service.

## Technology

- Next.js App Router and React
- JavaScript
- Tailwind CSS and custom responsive CSS
- Framer Motion
- Lucide React

## Requirements

- Node.js 22.14.0 or a compatible newer Node.js release
- npm

## Install and develop

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL, for example the Render URL assigned to the service |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public KamTech email used by the project-request form (currently the address shown on the K-mTech GitHub organization profile) |

The site URL stays blank until Render assigns the production address. The public contact email is prefilled from the organization's public GitHub profile and can be changed if KamTech confirms a different address. Do not put credentials, private tokens or passwords in `NEXT_PUBLIC_*` variables.

The public WhatsApp contact number is configured in `data/site-config.js`. Update it there if KamTech changes the number.

Other editable company details, social links, logo path and verified statistics are in `data/site-config.js`. Keep unsupported fields empty rather than publishing guessed information.

## Production build

```bash
npm run build
npm start
```

Next.js uses the `PORT` provided by Render; no development port is hard-coded. The production server runs at `http://localhost:3000` when `PORT` is not set locally.

## Media

The provided logo is stored at `public/images/kamtech-logo.jpeg`. No company video or licensed stock photography was supplied, so the technology showcase uses a self-contained animated illustration and works without external media. An approved KamTech video can be placed at `public/videos/kamtech-tech.mp4` and integrated as an optional enhancement; the site must continue to work if it is absent.

## Project structure

```text
app/
  globals.css
  layout.js
  page.js
  robots.js
  sitemap.js
components/
  site-client.jsx
data/
  site-config.js
  site-content.js
public/
  images/kamtech-logo.jpeg
  videos/
render.yaml
```

## Deploy to Render

1. Create a repository named `kamtech-website` in the `K-mTech` GitHub organization and push this project.
2. In Render, choose **New → Blueprint** and connect the repository containing `render.yaml`, or create a Node web service from the repository.
3. Use the build command `npm install && npm run build` and the start command `npm start`. The included Blueprint already defines these commands and a free web-service plan.
4. Keep `NEXT_PUBLIC_CONTACT_EMAIL` set to the confirmed public address (`kamtech@gmail.com`), retain the confirmed WhatsApp number in `data/site-config.js`, and set `NEXT_PUBLIC_SITE_URL` to the exact URL Render assigns to the service.
5. Deploy and verify the site, contact form configuration, `/robots.txt` and `/sitemap.xml`.
6. To connect a custom domain later, add it in the Render service's **Settings → Custom Domains**, follow Render's DNS instructions, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

The free Render plan may spin down after inactivity and can have a cold start. Select a paid plan only if KamTech approves the associated cost.

## GitHub organization links

After the live URL is confirmed:

1. Set the website URL in the `K-mTech` organization profile.
2. Add it to the organization profile README in the `K-mTech/.github` repository.
3. Set the same URL in the `kamtech-website` repository's **About → Website** field.

The organization profile README requires the organization-owned `.github/profile/README.md` file. Do not add a guessed URL before the Render service is live.
