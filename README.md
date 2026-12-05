# Evechain — Organization Portal

A modern, static-first organization website and interactive Web4 application for the Evechain organization.

The site introduces **Vector Network — Web4**, explains the protocol architecture, gives developers a practical start, documents operator responsibilities, provides a read-only node inspector, and presents the organization's open-source project portfolio.

## Product areas

- **Overview:** organization identity, protocol introduction, system concepts and network profiles.
- **Protocol:** Person, Entity, Agent, Participant and Node roles; READ / WRITE / OWN / ACT capabilities; Spaces → Regions → Wallets → Tokens; vector dimensions and BFT finality.
- **Architecture:** the source-to-commit pipeline and repository map, with the Rust kernel shown as the authoritative state machine.
- **Developers:** local Sandbox quickstart, five official SDK language entry points, signed client example and canonical documentation.
- **Operations:** Sandbox, Beta and Live profile distinctions, Live readiness gates and operator runbooks.
- **Network console:** opt-in, read-only HTTP inspection of `/healthz`, `/readyz`, `/v1/network/info`, `/v1/network/status` and `/v1/consensus/status` at an endpoint supplied by the visitor. HTTP error payloads are retained for operational diagnosis.
- **Organization:** current Evechain repositories and their documented responsibilities.

The interface uses hash-based navigation and ships as static assets. No server runtime, database, credentials, API keys, wallet connection or backend is required to host the organization site.

## Source of truth

The pages are based on the current `Evechain/core` repository and the public Evechain organization repositories. Core protocol descriptions intentionally follow these boundaries:

- Rust `crates/vnetwork-core` owns authoritative protocol state transitions.
- BFT consensus uses a minimum supermajority quorum threshold of 6,667 basis points.
- Durable events and consensus commits underpin state replay, reconstruction and recovery.
- Web4 is the whole Vector Network protocol, not a product layered on top.
- READ, WRITE, OWN and ACT are independent, scoped capabilities.
- The current 3D token vector is `[token, authratio(au), energy]`; the core's present transfer invariant permits only the token dimension to move.
- A joining participant, full node and authorized consensus signer are different roles.
- The Security repository is described as a separate supplementary project, not as an integrated core crate.
- The Live profile is described as a production profile with documented prerequisites. This website does not claim that a public Live network is already operating.

## Local development

Requirements: Node.js 24 and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL. To run type checking and generate the production bundle:

```bash
npm run typecheck
npm run build
npm run preview
```

The build is emitted to `dist/`.

## Cloudflare Pages deployment

This repository is configured for Cloudflare Pages at the hostname root. It must not use the GitHub Pages `/pages/` base path.

Create a Git-connected Pages project:

1. Open the Cloudflare dashboard and go to **Workers & Pages**.
2. Select **Create application**, choose **Pages**, then choose **Connect to Git** / **Import an existing Git repository**.
3. Authorize Cloudflare Pages to access the **Evechain** GitHub organization and select `Evechain/pages`.
4. Set the production branch to `main`.
5. Use these build settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | React (Vite), or None |
   | Root directory | Leave blank (repository root) |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Environment variable | `NODE_VERSION=24` |

6. Select **Save and Deploy**.

Cloudflare Pages Git integration builds and deploys pushes to the production branch and can create preview deployments for other branches. The resulting production URL is shown in the Cloudflare Pages project. Add a custom domain under the project's **Custom domains** settings when ready.

### Continuous integration

The GitHub Actions workflow in `.github/workflows/pages.yml` is a validation workflow only. It runs TypeScript checks and the Vite production build for pull requests and pushes to `main`; it does not try to deploy through GitHub Pages.

Cloudflare Pages handles deployment through its Git integration. Do not enable GitHub Pages or add GitHub Pages deployment secrets for this setup.

## Network console and CORS

The Network Console performs three GET requests directly from the visitor's browser:

- `GET {endpoint}/healthz`
- `GET {endpoint}/v1/network/info`
- `GET {endpoint}/v1/network/status`

The endpoint must expose JSON responses and permit the Cloudflare Pages origin in its CORS policy. A cross-origin request can fail even if the node is healthy; in that case check the node's allowed-origin configuration or inspect the endpoint using an operator's own tooling.

The console makes live, no-cache GET requests directly from the browser to the endpoint supplied by the visitor. It preserves non-2xx health/readiness payloads and displays each probe's HTTP status. It has no write controls and never asks for a signing key, passphrase or node credential. No production RPC endpoint is hard-coded: a public network status is displayed only after an operator supplies an endpoint that responds.

## Production delivery

- Cloudflare Pages serves the static application from the repository's `dist/` build output.
- `public/_headers` applies content security, framing, transport, referrer and permissions policies.
- Fingerprinted `/assets/` files are cached as immutable; the HTML entry point is revalidated.
- `robots.txt`, `sitemap.xml`, canonical metadata and Organization JSON-LD are included for search engines.
- `.well-known/security.txt` publishes the repository security-advisory contact.
- The site does not embed an unverified public RPC endpoint or invent network health, height or signer data.

## Design and accessibility

- Responsive desktop and mobile layouts.
- Dark and light themes.
- Keyboard-accessible navigation and command palette (`⌘K` / `Ctrl+K`).
- Reduced-motion preference support.
- Semantic page landmarks, labels, and visible focus states.
- No decorative chart that could be mistaken for live metrics.
- The architecture graphic is a static protocol illustration; operational data is requested from operator-supplied node endpoints in the Network Console.

## Repository structure

```text
.
├── .github/workflows/pages.yml
├── public/
│   ├── favicon.svg
│   └── social-card.svg
├── src/
│   ├── App.tsx
│   ├── data.ts
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## License

The repository's existing LICENSE remains in place. Dependencies are managed through npm and retain their own upstream licenses.
