# Lamp Beam Layout Board

Plot overlapping spot beams on a work surface and inspect the beam footprint as height and angle change.

[Open the browser app](https://surfingcoder.com/apps/lamp-beam-layout-board/)

![Browser capture of the running app](docs/demo.webp)

Use the controls to inspect and adjust one light at a time. The diagram counts geometric coverage of a 6 × 3.6 metre plane. The overlap percentage is the share of the full plane covered by at least two beams. It does not estimate brightness or reflected light. Set bearing to zero for east, or 90 degrees for north.

## Run locally

Run `python -m http.server 8000` in this directory and open [localhost:8000](http://localhost:8000/). The application uses browser JavaScript with no package installation.

Enable Highlight overlap to shade the parts of the surface that fall inside at least two beams. Unlit reports the area outside every beam.

## Verify

Run `node --test` with Node.js 22 or newer.
