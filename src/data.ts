export type PageId = "home" | "protocol" | "architecture" | "developers" | "operations" | "network" | "organization";

export const navigation: { id: PageId; label: string; key: string }[] = [
  { id: "home", label: "Overview", key: "01" },
  { id: "protocol", label: "Protocol", key: "02" },
  { id: "architecture", label: "Architecture", key: "03" },
  { id: "developers", label: "Developers", key: "04" },
  { id: "operations", label: "Operations", key: "05" },
  { id: "network", label: "Network console", key: "06" },
  { id: "organization", label: "Organization", key: "07" },
];

export const architecture = [
  {
    number: "01",
    name: "Vector Language",
    label: "Source",
    description: "The .vx and .vdx language frontend parses, validates and compiles deterministic programs into canonical operations.",
    path: "vendor/vectorspace",
    detail: "Lexer · parser · compiler · semantic checks",
  },
  {
    number: "02",
    name: "Protocol types",
    label: "Contract",
    description: "Shared identities, operations, events, canonical encoding and commitments define the protocol's data contract.",
    path: "crates/vnetwork-types",
    detail: "Canonical types · Ed25519 · BLAKE3",
  },
  {
    number: "03",
    name: "Rust kernel",
    label: "Authority",
    description: "One authoritative state machine validates permissions and applies state changes atomically. Failed programs do not leave partial state.",
    path: "crates/vnetwork-core",
    detail: "Validation · transitions · replay · reconstruction",
  },
  {
    number: "04",
    name: "BFT consensus",
    label: "Finality",
    description: "Eligible signers independently verify proposals and produce quorum certificates under a supermajority threshold.",
    path: "crates/vnetwork-consensus",
    detail: "Signer epochs · equivocation protection · quorum",
  },
  {
    number: "05",
    name: "Durable storage",
    label: "History",
    description: "Append-only event and commit logs, certified checkpoints and snapshots support deterministic recovery.",
    path: "crates/vnetwork-storage",
    detail: "WAL · checkpoints · snapshots · recovery",
  },
  {
    number: "06",
    name: "Node runtime",
    label: "Network",
    description: "Independent nodes discover peers, replicate committed state and synchronize using encrypted libp2p transports.",
    path: "crates/vnetwork-node",
    detail: "libp2p · discovery · gossip · synchronization",
  },
  {
    number: "07",
    name: "API and CLI",
    label: "Interface",
    description: "HTTP, WebSocket and command-line interfaces expose protocol operations without becoming a second source of truth.",
    path: "crates/vnetwork-api · crates/vnetwork-cli",
    detail: "HTTP · WebSocket · vn CLI",
  },
  {
    number: "08",
    name: "SDKs and Explorer",
    label: "Access",
    description: "Language clients and the Explorer help applications and operators connect, inspect and verify network data.",
    path: "sdks/ · app/ · components/",
    detail: "Rust · JavaScript · TypeScript · Python · Go",
  },
];

export const capabilities = [
  {
    key: "READ",
    title: "Inspect",
    description: "Read only the data covered by an exact resource scope.",
    note: "A read grant does not authorize mutation.",
  },
  {
    key: "WRITE",
    title: "Change",
    description: "Update permitted non-financial state and metadata.",
    note: "Writes remain subject to kernel validation and consensus.",
  },
  {
    key: "OWN",
    title: "Govern",
    description: "Manage ownership, lifecycle and delegation within held authority.",
    note: "OWN does not imply permission to execute actions.",
  },
  {
    key: "ACT",
    title: "Execute",
    description: "Invoke explicitly allowed operations within their defined constraints.",
    note: "ACT is never implied by Entity ownership or control.",
  },
];

export const sdkCards = [
  { name: "Rust", id: "rust", path: "sdks/rust", docs: "docs/sdk/RUST.md", detail: "Native client for systems and infrastructure.", command: "cargo add vnetwork-sdk" },
  { name: "TypeScript", id: "typescript", path: "sdks/typescript", docs: "docs/sdk/TYPESCRIPT.md", detail: "Typed interfaces for web and Node applications.", command: "Browse the TypeScript SDK source" },
  { name: "JavaScript", id: "javascript", path: "sdks/javascript", docs: "docs/sdk/JAVASCRIPT.md", detail: "Node and browser clients with event streaming.", command: "Browse the JavaScript SDK source" },
  { name: "Python", id: "python", path: "sdks/python", docs: "docs/sdk/PYTHON.md", detail: "Python client for services, tools and automation.", command: "Browse the Python SDK source" },
  { name: "Go", id: "go", path: "sdks/go", docs: "docs/sdk/GO.md", detail: "Standard-library client for Go services.", command: "Browse the Go SDK source" },
];

export const repositories = [
  {
    name: "core",
    title: "Vector Network core",
    category: "Protocol implementation",
    description: "The authoritative Rust state machine, BFT consensus, storage, node runtime, HTTP API, CLI, SDKs and Explorer.",
    url: "https://github.com/Evechain/core",
    accent: "mint",
  },
  {
    name: "docs",
    title: "Documentation",
    category: "Specifications and references",
    description: "Protocol concepts, formal rules, operational guidance, security expectations and implementation references.",
    url: "https://github.com/Evechain/docs",
    accent: "blue",
  },
  {
    name: "evebook",
    title: "Vector Language",
    category: "Language and tooling",
    description: "The Vector Language compiler, parser, interpreter, editor grammar and .vx / .vdx examples.",
    url: "https://github.com/Evechain/evebook",
    accent: "violet",
  },
  {
    name: "bots",
    title: "Bots",
    category: "Device-resident agents",
    description: "A mobile agent host and multi-language SDK workstream with device-side identity, encrypted storage and policy-aware actions.",
    url: "https://github.com/Evechain/bots",
    accent: "amber",
  },
  {
    name: "Security",
    title: "Security layer",
    category: "Supplementary security project",
    description: "A separate Rust security-boundary project for request validation, signatures, replay checks, policy and audit records.",
    url: "https://github.com/Evechain/Security",
    accent: "rose",
  },
];

export const quickstart = [
  "git clone https://github.com/Evechain/core.git",
  "cd core",
  "cargo build --workspace",
  "./scripts/sandbox-up.sh",
  "./scripts/health-check.sh",
];

export const profileCards = [
  {
    name: "Sandbox",
    code: "SANDBOX",
    description: "Local development and disposable multi-node testing.",
    badge: "Local",
    tone: "mint",
  },
  {
    name: "Beta",
    code: "BETA",
    description: "A shared pre-release profile provisioned from one committed genesis.",
    badge: "Pre-release",
    tone: "blue",
  },
  {
    name: "Live",
    code: "LIVE",
    description: "The permanent public-network profile with independent signer and operational requirements.",
    badge: "Production profile",
    tone: "amber",
  },
];

export const usefulLinks = [
  { label: "Developer quickstart", href: "https://github.com/Evechain/core/blob/main/docs/developers/QUICKSTART.md" },
  { label: "Protocol foundation", href: "https://github.com/Evechain/core/blob/main/docs/web4/WEB4_PROTOCOL_FOUNDATION.md" },
  { label: "Architecture guide", href: "https://github.com/Evechain/core/blob/main/ARCHITECTURE.md" },
  { label: "Live deployment runbook", href: "https://github.com/Evechain/core/blob/main/docs/operations/LIVE_DEPLOYMENT.md" },
  { label: "Security policy", href: "https://github.com/Evechain/core/blob/main/SECURITY.md" },
];