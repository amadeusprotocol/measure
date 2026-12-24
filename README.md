# Amadeus Measure

[Measurement sheet](MEASUREMENT.md) · [Website](https://measure.ama.one)

The Vite build renders the sheet to static HTML and exports the full registry and debug client pins. The client hydrates the page for search, filtering and copying.

## Publishing

Edit the tables in MEASUREMENT.md. Run `npm ci` and `npm run build` with Node 22.16 or newer. Cloudflare Pages builds main and serves dist. The debug pins describe the launch configuration. The runtime snapshot is an operator observation only.

A push to main triggers a Cloudflare Pages build via the repository secret `PAGES_DEPLOY_HOOK`. The workflow confirms that Cloudflare accepted the request. Check the Pages deployment for the build result. If native GitHub push events are enabled for this repository later, remove the hook and workflow to avoid duplicate builds.
