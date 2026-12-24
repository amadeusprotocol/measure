# Amadeus Measure

[Measurement sheet](MEASUREMENT.md) · [Website](https://measure.ama.one)

The Vite build renders the sheet to static HTML and exports the download registry. The client hydrates the page for search, filtering and copying.

## Publishing

Edit the tables in MEASUREMENT.md. Run `npm ci` and `npm run build` with Node 22.16 or newer. Cloudflare Pages builds main and serves dist. Add one row for each versioned guest archive. Reuse existing boot files and models when their hashes match. Keep machine and boot identities outside the sheet. The legacy pins.json is a separate snapshot for older clients.

A push to main triggers a Cloudflare Pages build via the repository secret `PAGES_DEPLOY_HOOK`. The workflow confirms that Cloudflare accepted the request. Check the Pages deployment for the build result. If native GitHub push events are enabled for this repository later, remove the hook and workflow to avoid duplicate builds.
