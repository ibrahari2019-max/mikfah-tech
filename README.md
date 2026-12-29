# MIKFAH TECH — Corporate Website

A static, frontend-only corporate website for **MIKFAH TECH**, built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **Bootstrap 5.3.3**, **Bootstrap Icons**, and **Google Fonts** (`Plus Jakarta Sans` and `DM Sans`).

No backend server, database, authentication system, or payment gateway is required.

## Pages

- `index.html` — Home (minimalist hero, capability strip with icons, 6 service cards, 3 selected project cards, why choose MIKFAH TECH icon grid, CTA)
- `about.html` — About MIKFAH TECH (headline, introduction, mission, vision, 6 values, 4-step approach)
- `services.html` — Minimalist icon-led services grid with concise capability lists
- `projects.html` — Filterable portfolio showcase (`All Projects`, `Software Development`, `Artificial Intelligence`, `Education Technology`)
- `contact.html` — Client-side validated enquiry form that prepares direct Email (`mailto:`) and WhatsApp (`wa.me`) messages

## Folder Structure

```text
mikfah-tech-website/
├── index.html
├── about.html
├── services.html
├── projects.html
├── contact.html
├── vercel.json
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── clon-core.js
│   │   ├── projects-data.js
│   │   └── main.js
│   ├── images/
│   │   ├── logo.svg
│   │   ├── mcare-pharmacy-dashboard.png
│   │   ├── ai-sign-language.png
│   │   └── school-management-dashboard.png
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Official Contact Details

- **Email:** `mikfahtech@gmail.com`
- **Phone / WhatsApp:** `09069384731` / `07089459265` (`https://wa.me/2349069384731`)
- **Head Office:** Abubakar Usman Road, Jama'a, Zango Shanu, Zaria, Kaduna State, Nigeria

## Portfolio Screenshot Note

All three project preview screenshots stored locally in `assets/images/` are original illustrative product presentations designed specifically for this portfolio (MCare Pharmacy Inventory Management System, AI Sign Language Communication Application, and School Management System concept). No live school deployment or real patient data is claimed.

## Running Locally & Deployment

- **Local Chrome:** Open `index.html` directly in Google Chrome. All paths are relative (`./assets/...`).
- **Vercel:** Ready for `npm run build` outputting to `dist/` via `vercel.json`.
- **Shared Hosting:** Upload the built `dist/` files (or root HTML files and `assets/` directory) to your `public_html` (or web root) directory.
