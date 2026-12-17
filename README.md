# MeasureLab — GA4 Experiment

A responsive, static two-page website for exploring Google Analytics 4. No build steps or dependencies are required.

## Run locally

Open `index.html` in a browser or run a local HTTP server from this directory:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. To deploy with GitHub Pages, replace the contents of the existing site with these files and keep `index.html` at the publishing root.

## Analytics

Both pages retain the original GA4 measurement ID: `G-5H3J649FK3`.

- Page navigation uses the existing GA4 configuration on both pages.
- Learn more: `button_click` event with `button_name: learn_more`.
- Trigger test event: `button_click` event with `button_name: test_event`.

The home dashboard is an illustrative preview, not a live GA4 report. The test button reports when the request has been queued locally; actual receipt depends on network access, browser settings and GA4 availability. Check the GA4 property to verify reception. If publishing beyond a classroom test, review applicable privacy and consent requirements.

## Files

- `index.html` — Overview
- `about.html` — Experiment details
- `styles.css` — Responsive layout and styles
- `script.js` — GA4 custom interactions
