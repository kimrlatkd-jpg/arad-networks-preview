# ARAD Networks preview — V48

[Open the preview](https://kimrlatkd-jpg.github.io/arad-networks-preview/?v=48#home)

The December 4 revision replaces the entrance with light forming “Network for AI”, uses three bookmark tabs above a single equipment-and-software stage, and presents all three business pages in ordinary vertical document flow. Korean and English share one hierarchy.

SPN and AMLI copy follows the supplied revision. AMLI covers Fabric, NIC, Storage, Host and GPU through bind, reclaim and attestation. The metallic equipment images are concept visualizations. Partner logos remain hidden until approved assets are supplied.

## Development

Serve `site/` with a static HTTP server. The homepage uses `v48-home.js`, `v48-mobile-diagrams.js`, `v48.css`, and `v48-intro.js`. Internal business pages use `v48-interior.js` and `v48-interior.css`.

## Publishing

The existing Pages workflow validates the static site before publishing. Import the reviewed `source.zip` alongside the existing `media.zip` with the workflow’s `import_archives` option. The legacy four videos remain in the archive contract but the V48 entrance does not load them.

Editorial source lives in `content/insights/*.json` and is built by `scripts/build_insights.py`. This design preview keeps its noindex setting. Structured data describes visible company and product information; it does not guarantee search indexing or AI training/citation.

Licenses and media attribution are recorded in `site/licenses/` and `site/assets/fonts/OFL.txt`.
