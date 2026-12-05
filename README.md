# Evechain — Organization Portal

A modern, static-first organization website and interactive Web4 application for the Evechain organization.

The site introduces **Vector Network — Web4**, explains the protocol architecture, gives developers a practical start, documents operator responsibilities, provides a read-only node inspector, and presents the organization's open-source project portfolio.

## Product areas

- **Overview:** organization identity, protocol introduction, system concepts and network profiles.
- **Protocol:** Person, Entity, Agent, Participant and Node roles; READ / WRITE / OWN / ACT capabilities; Spaces → Regions → Wallets → Tokens; vector dimensions and BFT finality.
- **Architecture:** the source-to-commit pipeline and repository map, with the Rust kernel shown as the authoritative state machine.
- **Developers:** local Sandbox quickstart, five official SDK language entry points, signed client example and canonical documentation.
- **Operations:** Sandbox, Beta and Live profile distinctions, Live readiness gates and operator runbooks.
- **Network console:** opt-in, read-only HTTP inspection of \`/healthz\`, \`/v1/network/info\` and \`/v1/network/status\` at an endpoint supplied by the visitor.
- **Organization:** current Evechain repositories and their documented responsibilities.

The interface uses hash-based navigation and ships as static assets. No server runtime, database, credentials, API keys, wallet connection or backend is required to host the organization site.

## Source of truth

The pages are based on the current \`Evechain/core\` repository and the public Evechain organization repositories. Core protocol descriptions intentionally follow these boundaries:

- Rust \`crates/vnetwork-core\` owns authoritative protocol state transitions.
- BFT consensus uses a minimum supermajority quorum threshold of 6,667 basis points.
- Durable events and consensus commits underpin state replay, reconstruction and recovery.
- Web4 is the whole Vector Network protocol, not a product layered on top.
- READ, WRITE, OWN and ACT are independent, scoped capabilities.
- The current 3D token vector is \`[token, authratio(au), energy]\`; the core's present transfer invariant permits only the token dimension to move.
- A joining participant, full node and authorized consensus signer are different roles.
- The Security repository is described as a separate supplementary project, not as an integrated core crate.
- The Live profile is described as a production profile with documented prerequisites. This website does not claim that a public Live network is already operating.

## Local development

Requirements: Node.js 22.12+ (Node.js 24 recommended) and npm.

\`\`\`bash
npm install
npm run dev
\`\`\`

Vite prints the local development URL. To run type checking and generate the production bundle:

\`\`\`bash
npm run typecheck
npm run build
npm run preview
\`\`\`

The build is emitted to \`dist/\`.

## GitHub Pages deployment

This repository is configured for the project Pages path \`/pages/\`.

1. Open **Evechain/pages → Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Merge the website branch into \`main\`.
4. The \`Deploy Evechain Pages\` workflow builds the app and publishes the \`dist/\` artifact.
5. Review the workflow in the Actions tab and open the Pages URL shown by GitHub.

For a standard GitHub organization Pages setup, the expected project URL is:

\`\`\`text
https://evechain.github.io/pages/
\`\`\`

If Evechain uses a custom domain or a different Pages configuration, use the URL shown in repository Settings → Pages. The Vite \`base\` value in \`vite.config.ts\` must match the published path.

The workflow builds pull requests but only deploys from the default \`main\` branch. It does not publish preview deployments from unmerged branches.

## Network console and CORS

The Network Console performs three GET requests directly from the visitor's browser:

- \`GET {endpoint}/healthz\`
- \`GET {endpoint}/v1/network/info\`
- \`GET {endpoint}/v1/network/status\`

The endpoint must expose JSON responses and permit the Pages origin in its CORS policy. A cross-origin request can fail even if the node is healthy; in that case check the node's allowed-origin configuration or inspect the endpoint using an operator's own tooling.

The console has no write controls and never asks for a signing key or passphrase. The site has no default endpoint and does not display simulated network telemetry.

## Design and accessibility

- Responsive desktop and mobile layouts.
- Dark and light themes.
- Keyboard-accessible navigation and command palette (\`⌘K\` / \`Ctrl+K\`).
- Reduced-motion preference support.
- Semantic page landmarks, labels, and visible focus states.
- No decorative chart that could be mistaken for live metrics.
- Protocol illustration is explicitly labelled as a model, not live telemetry.

## Repository structure

\`\`\`text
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
\`\`\`

## License

The repository's existing LICENSE remains in place. Dependencies are managed through npm and retain their own upstream licenses.