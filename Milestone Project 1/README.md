# Nova Fest 2027 — College Event Portal

A responsive, single-page event portal for Riverton College's three-day student festival. Built with HTML, CSS, and vanilla JavaScript; no build tools or package installation are needed.

## Run locally

Open `index.html` in a modern browser. For local development, VS Code's Live Server extension can serve the folder and reload the page as files change.

## What's included

- Festival homepage with event details and a live countdown to 22 May 2027.
- Six event listings with category filters and quick registration actions.
- Three-day schedule with keyboard-accessible day tabs.
- Event photo gallery, contact details, and a validated contact form.
- Responsive navigation, registration dialog, and mobile layouts.
- Registration demo stores submitted details in the browser's `localStorage` under `novaFestRegistrations`.

## Before publishing

Update the festival name, college details, dates, email address, schedule, and event copy in `index.html`. Replace the sample photo URLs in `styles.css` with approved festival images if available. The contact form currently provides an on-page demo confirmation and does not send email; connect it to an approved form service or a server endpoint before collecting real messages. Registration is stored only in the visitor's browser and is not submitted to an organizer.

## Host the site

This is a static website. Publish the contents of this folder using GitHub Pages, Netlify, or another static host. No build command is required. The Google Fonts and photo URLs need an internet connection; system font fallbacks are included.
