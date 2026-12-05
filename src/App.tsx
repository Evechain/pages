import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  architecture,
  capabilities,
  navigation,
  profileCards,
  quickstart,
  repositories,
  sdkCards,
  usefulLinks,
} from "./data";
import type { PageId } from "./data";

const GITHUB_CORE = "https://github.com/Evechain/core";
const DOCS_QUICKSTART = "https://github.com/Evechain/core/blob/main/docs/developers/QUICKSTART.md";

type IconName = "arrow-right"|"arrow-up-right"|"chevron-down"|"search"|"sun"|"moon"|"network"|"key-round"|"history"|"shield-check"|"layers"|"code"|"book-open"|"copy"|"check"|"arrow-up"|"menu"|"x"|"compass"|"activity"|"home"|"building";
const iconArtwork: Record<IconName, ReactNode> = {
"arrow-right": <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
"arrow-up-right": <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
"chevron-down": <path d="m6 9 6 6 6-6"/>,
search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
moon: <path d="M20.5 14.1A8.5 8.5 0 0 1 9.9 3.5 8.8 8.8 0 1 0 20.5 14.1Z"/>,
network: <><circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="m10.9 7-4.8 9m7-9 4.8 9M7.3 18h9.4"/></>,
"key-round": <><circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 8-8M16 7l2 2m-5 1 2 2"/></>,
history: <><path d="M3 12a9 9 0 1 0 2.7-6.4L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/></>,
"shield-check": <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
code: <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-12-4 16"/>,
"book-open": <><path d="M12 7v14m0-14C9 4.5 5.5 4 3 5v13c3-1 6-.5 9 2m0-13c3-2.5 6.5-3 9-2v13c-3-1-6-.5-9 2"/></>,
copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>,
check: <path d="m5 12 4 4L19 6"/>,
"arrow-up": <><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></>,
menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
x: <path d="m18 6-12 12M6 6l12 12"/>,
compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></>,
activity: <path d="M3 12h4l3-8 4 16 3-8h4"/>,
home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1Z"/>,
building: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2M10 21v-3h4v3"/></>
};
function Icon({name,size=16,strokeWidth=1.8,className=""}:{name:IconName;size?:number;strokeWidth?:number;className?:string}) {
 return <svg className={("ui-icon "+className).trim()} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{iconArtwork[name]}</svg>;
}
const navIcons: Record<PageId,IconName> = {home:"home",protocol:"shield-check",architecture:"layers",developers:"code",operations:"activity",network:"network",organization:"building"};

function readRoute(): PageId {
  if (typeof window === "undefined") return "home";
  const raw = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  const known = navigation.find((item) => item.id === raw);
  return known?.id ?? "home";
}

function useRoute() {
  const [route, setRoute] = useState<PageId>(readRoute);

  useEffect(() => {
    const onChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onChange);
    if (!window.location.hash) window.history.replaceState(null, "", "#/home");
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = (next: PageId) => {
    const update = () => {
      window.location.hash = "/" + next;
      setRoute(next);
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    const viewDocument = document as Document & {
      startViewTransition?: (callback: () => void) => void;
    };
    if (typeof viewDocument.startViewTransition === "function") {
      viewDocument.startViewTransition(update);
    } else {
      update();
    }
  };

  return { route, navigate };
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return <img className={"brand-mark" + (compact ? " brand-mark-compact" : "")} src="/brand/evechain-mark.svg" alt="" aria-hidden="true" />;
}

function Wordmark({ onClick }: { onClick: () => void }) {
  return (
    <button className="wordmark" onClick={onClick} aria-label="Evechain home">
      <BrandMark />
      <span className="wordmark-copy">
        <strong>Evechain</strong>
        <small>VECTOR NETWORK</small>
      </span>
    </button>
  );
}

function Eyebrow({ children, mark = false }: { children: ReactNode; mark?: boolean }) {
  return <div className="eyebrow">{mark && <span className="eyebrow-dot" />}{children}</div>;
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <Icon name={diagonal ? "arrow-up-right" : "arrow-right"} size={14} className="arrow-glyph" />;
}

function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;
}

function Button({
  children,
  onClick,
  href,
  secondary = false,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  secondary?: boolean;
  className?: string;
}) {
  const classes = "button " + (secondary ? "button-secondary " : "button-primary ") + className;
  if (href) return <a className={classes} href={href}>{children}</a>;
  return <button type="button" className={classes} onClick={onClick}>{children}</button>;
}

function PageIntro({
  eyebrow,
  title,
  description,
  aside,
}: {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div>
        <Eyebrow mark>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {aside && <div className="page-intro-aside">{aside}</div>}
    </section>
  );
}

function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return <button className="copy-button" onClick={copy} type="button"><Icon name={copied ? "check" : "copy"} size={13} />{copied ? "Copied" : label}</button>;
}

function CodeBlock({ lines, language = "SHELL", title }: { lines: string[]; language?: string; title?: string }) {
  const code = lines.join("\n");
  return (
    <div className="code-window">
      <div className="code-window-top">
        <div className="window-dots"><i /><i /><i /></div>
        <span>{title ?? language}</span>
        <CopyButton value={code} />
      </div>
      <pre><code>{lines.map((line, index) => (
        <span className="code-line" key={index}><em>{String(index + 1).padStart(2, "0")}</em>{line || " "}</span>
      ))}</code></pre>
    </div>
  );
}

function Header({
  route,
  navigate,
  onSearch,
  theme,
  toggleTheme,
}: {
  route: PageId;
  navigate: (id: PageId) => void;
  onSearch: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const go = (id: PageId) => {
    navigate(id);
    setMenuOpen(false);
  };
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Wordmark onClick={() => go("home")} />
        <nav className={"main-nav" + (menuOpen ? " main-nav-open" : "")} aria-label="Main navigation">
          {navigation.slice(0, 6).map((item) => (
            <button
              className={route === item.id ? "nav-link nav-link-active" : "nav-link"}
              key={item.id}
              onClick={() => go(item.id)}
            >
              <Icon name={navIcons[item.id]} size={14} className="nav-icon" />{item.label}
            </button>
          ))}
          <button
            className={route === "organization" ? "nav-link nav-link-active mobile-org-link" : "nav-link mobile-org-link"}
            onClick={() => go("organization")}
          >
            Organization
          </button>
        </nav>
        <div className="topbar-actions">
          <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme" title="Toggle theme">
            <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
          </button>
          <button className="search-trigger" onClick={onSearch} aria-label="Search pages">
            <span className="search-trigger-icon"><Icon name="search" size={15} /></span><span>Search</span><kbd>⌘ K</kbd>
          </button>
          <ExternalLink href={GITHUB_CORE} className="topbar-github">GitHub <Arrow diagonal /></ExternalLink>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">
            <Icon name={menuOpen ? "x" : "menu"} size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroVisual() {
  const nodes = [
    { x: 204, y: 62, r: 8, label: "PERSON" },
    { x: 88, y: 132, r: 7, label: "ENTITY" },
    { x: 320, y: 132, r: 7, label: "AGENT" },
    { x: 204, y: 208, r: 10, label: "KERNEL" },
    { x: 76, y: 280, r: 6, label: "NODE" },
    { x: 332, y: 280, r: 6, label: "SIGNER" },
    { x: 204, y: 346, r: 7, label: "EVENT" },
  ];
  const edges = [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6],[1,4],[2,5]];
  return (
    <div className="hero-visual" aria-label="Illustration of identities and network components connected through a shared kernel">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-caption">VECTOR NETWORK <span>·</span> PROTOCOL ARCHITECTURE</div>
      <svg viewBox="0 0 408 408" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="linkLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#777777" stopOpacity=".18" />
            <stop offset=".55" stopColor="#f2f2f2" stopOpacity=".8" />
            <stop offset="1" stopColor="#a0a0a0" stopOpacity=".26" />
          </linearGradient>
          <radialGradient id="coreGlow">
            <stop offset="0" stopColor="#f2f2f2" stopOpacity=".24" />
            <stop offset="1" stopColor="#f2f2f2" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="204" cy="208" r="112" fill="url(#coreGlow)" />
        {edges.map(([a,b]) => (
          <line key={a + "-" + b} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="url(#linkLine)" strokeWidth="1.2" />
        ))}
        <circle cx="204" cy="208" r="62" stroke="#f2f2f2" strokeOpacity=".19" strokeDasharray="3 7" />
        {nodes.map((node, index) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r={node.r + 12} fill="#f2f2f2" opacity=".035" />
            <circle cx={node.x} cy={node.y} r={node.r + 4} fill="#111111" stroke={index === 3 ? "#f2f2f2" : "#888888"} strokeOpacity={index === 3 ? ".85" : ".55"} />
            <circle cx={node.x} cy={node.y} r={node.r / 2.4} fill={index === 3 ? "#ffffff" : "#c8c8c8"} />
          </g>
        ))}
        <circle cx="204" cy="208" r="32" fill="#080808" stroke="#f2f2f2" strokeOpacity=".5" />
        <path d="M204 187 222 197.5v21L204 229l-18-10.5v-21L204 187Z" stroke="#f2f2f2" strokeWidth="1.2" fill="none" />
        <path d="M204 187v21m0 0 18 10.5M204 208l-18 10.5" stroke="#f2f2f2" strokeWidth="1.2" />
      </svg>
      {nodes.filter((n) => n.label !== "KERNEL").map((node) => (
        <span className={"visual-label label-" + node.label.toLowerCase()} key={node.label}>{node.label}</span>
      ))}
      <div className="visual-center-label"><strong>CORE</strong><small>AUTHORITATIVE STATE</small></div>
      <div className="visual-footnote"><span>01</span> SHARED STATE <i /> <span>02</span> VERIFIED EVENTS <i /> <span>03</span> REPLAYABLE HISTORY</div>
    </div>
  );
}

function HomePage({ navigate }: { navigate: (id: PageId) => void }) {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-copy">
          <Eyebrow mark>INDEPENDENT NETWORK INFRASTRUCTURE</Eyebrow>
          <h1>Build on a network<br />that can <span>prove its work.</span></h1>
          <p className="hero-lede">
            Evechain is developing Vector Network — a deterministic Web4 protocol for identities,
            entities, agents and value, built around shared state and verifiable operations.
          </p>
          <div className="hero-actions">
            <Button onClick={() => navigate("developers")}>Start building <Arrow /></Button>
            <Button secondary onClick={() => navigate("protocol")}>Explore the protocol</Button>
          </div>
          <div className="hero-meta">
            <span><i className="meta-dot" /> OPEN DEVELOPMENT</span>
            <span>RUST-AUTHORITATIVE CORE</span>
            <span>EVENT-SOURCED STATE</span>
          </div>
        </div>
        <HeroVisual />
      </section>

      <section className="signal-strip section-shell">
        <div className="signal-item"><strong>01</strong><span>One protocol</span><small>Web4 is the network itself</small></div>
        <div className="signal-item"><strong>02</strong><span>Independent signers</span><small>BFT supermajority finality</small></div>
        <div className="signal-item"><strong>03</strong><span>Durable history</span><small>Events, proofs and replay</small></div>
        <div className="signal-item"><strong>04</strong><span>Open interfaces</span><small>Five SDK languages</small></div>
      </section>

      <section className="section-shell section-block">
        <div className="section-heading">
          <div><Eyebrow>THE NETWORK</Eyebrow><h2>One foundation.<br /><span>Many ways to build.</span></h2></div>
          <p>Rather than splitting identity, assets, applications and agents across disconnected systems, Vector Network models them in one protocol with explicit authority and a replayable history.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card feature-card-large">
            <div className="feature-number">01 / IDENTITY</div>
            <div className="feature-symbol symbol-orbit"><Icon name="network" size={24} /></div>
            <h3>Principals with clear roles</h3>
            <p>Persons, Entities, Agents, Participants and Nodes are distinct protocol identities. An agent never becomes an owner or signer by assumption.</p>
            <button className="text-link" onClick={() => navigate("protocol")}>Understand the model <Arrow /></button>
          </article>
          <article className="feature-card">
            <div className="feature-number">02 / AUTHORITY</div>
            <div className="feature-symbol symbol-keys"><Icon name="key-round" size={23} /></div>
            <h3>Permissions that mean something</h3>
            <p>READ, WRITE, OWN and ACT are separate rights with scoped grants, limits, expiry and revocation.</p>
            <button className="text-link" onClick={() => navigate("protocol")}>Explore capabilities <Arrow /></button>
          </article>
          <article className="feature-card">
            <div className="feature-number">03 / HISTORY</div>
            <div className="feature-symbol symbol-history"><Icon name="history" size={23} /></div>
            <h3>State with a history</h3>
            <p>Committed events, durable logs, certified checkpoints and deterministic reconstruction make state independently inspectable.</p>
            <button className="text-link" onClick={() => navigate("architecture")}>See the architecture <Arrow /></button>
          </article>
        </div>
      </section>

      <section className="dark-band">
        <div className="section-shell dark-band-inner">
          <div className="dark-band-copy">
            <Eyebrow mark>THE WEB4 MODEL</Eyebrow>
            <h2>Web4 isn't another layer.<br /><span>It is the whole network.</span></h2>
            <p>Identity, entities, agents, spaces, regions, wallets, tokens, contracts, consensus, language and developer interfaces belong to the same shared protocol.</p>
            <Button secondary onClick={() => navigate("architecture")}>View system architecture <Arrow /></Button>
          </div>
          <div className="stack-visual">
            {[
              ["IDENTITIES", "Person · Entity · Agent"],
              ["STRUCTURE", "Spaces · Regions · Wallets"],
              ["VALUE", "Tokens · Contracts"],
              ["AUTHORITY", "Capabilities · Signers"],
              ["HISTORY", "Events · Proofs · Replay"],
            ].map(([title, detail], index) => (
              <div className="stack-row" key={title} style={{ marginLeft: index * 17 }}>
                <span>{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong><small>{detail}</small><i><Icon name="arrow-up-right" size={13} /></i>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell section-block developer-preview">
        <div className="section-heading">
          <div><Eyebrow>BUILT FOR DEVELOPERS</Eyebrow><h2>Bring your language.<br /><span>Keep one source of truth.</span></h2></div>
          <p>Connect through native SDKs or the public protocol interfaces. Clients submit and inspect data; the Rust kernel remains authoritative for every state transition.</p>
        </div>
        <div className="language-row">
          {sdkCards.map((sdk, index) => <div className="language-chip" key={sdk.id}><span>{String(index + 1).padStart(2, "0")}</span>{sdk.name}<i><Icon name="arrow-up-right" size={13} /></i></div>)}
        </div>
        <div className="developer-cta">
          <div><strong>Get from zero to a local four-node Sandbox.</strong><small>Start with the quickstart, then connect using the SDK that fits your stack.</small></div>
          <Button onClick={() => navigate("developers")}>Open developer hub <Arrow /></Button>
        </div>
      </section>

      <section className="section-shell section-block">
        <div className="section-heading">
          <div><Eyebrow>NETWORK PROFILES</Eyebrow><h2>Clear environments.<br /><span>Different responsibilities.</span></h2></div>
          <p>Sandbox, Beta and Live are operating profiles with distinct deployment, governance and availability requirements.</p>
        </div>
        <div className="profile-grid">
          {profileCards.map((profile) => (
            <article className={"profile-card profile-" + profile.tone} key={profile.code}>
              <div className="profile-top"><span>{profile.code}</span><i>{profile.badge}</i></div>
              <h3>{profile.name}</h3>
              <p>{profile.description}</p>
            </article>
          ))}
        </div>
        <div className="note-line"><span>NOTE</span><p>Live launch requires independent signer operators, approved policy, reachable infrastructure, TLS, monitoring, backups and tested recovery. See the operator runbook for the complete gates.</p></div>
      </section>

      <section className="closing-band section-shell">
        <div><Eyebrow mark>EXPLORE THE IMPLEMENTATION</Eyebrow><h2>Start with the source.<br /><span>Build with confidence.</span></h2></div>
        <div className="closing-actions">
          <Button href={GITHUB_CORE}>Explore core on GitHub <Arrow diagonal /></Button>
          <Button secondary onClick={() => navigate("organization")}>View the organization</Button>
        </div>
      </section>
    </>
  );
}

function ProtocolPage({ navigate }: { navigate: (id: PageId) => void }) {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="PROTOCOL / FOUNDATION"
        title="A shared protocol for identities, state and action."
        description="Vector Network brings identities, programmable entities, hierarchy, value and network authority into one deterministic system. Web4 describes the whole protocol — not an application layered above it."
        aside={<div className="intro-stat"><strong>2/3+</strong><span>Minimum BFT quorum threshold</span><small>6,667 basis points</small></div>}
      />
      <section className="protocol-model section-panel">
        <div className="panel-heading"><div><Eyebrow>01 / PRINCIPALS</Eyebrow><h2>Different roles.<br /><span>Explicit boundaries.</span></h2></div><p>Each principal has a distinct purpose in the protocol. Identity, membership, infrastructure and machine authority are not interchangeable.</p></div>
        <div className="principal-grid">
          {[
            ["P", "Person", "A human principal associated with a participant identity."],
            ["E", "Entity", "A personal workspace, organization, business, project or institution."],
            ["A", "Agent", "A separately keyed machine principal that acts under delegated capabilities."],
            ["N", "Node", "Network infrastructure that stores, verifies and synchronizes protocol state."],
          ].map(([letter, title, description]) => (
            <article className="principal-card" key={title}><span>{letter}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
        <div className="callout callout-neutral"><strong>Participant ≠ Node ≠ Agent</strong><p>A participant joins the network. A node runs network infrastructure. An agent is a separately keyed actor. Joining does not grant signer authority.</p></div>
      </section>

      <section className="section-panel">
        <div className="panel-heading"><div><Eyebrow>02 / CAPABILITIES</Eyebrow><h2>Authority is <span>granted, not assumed.</span></h2></div><p>Web4 authorization is deny-by-default. Rights are independent and apply to specific scopes, operations and constraints.</p></div>
        <div className="capability-grid">
          {capabilities.map((item, index) => (
            <article className="capability-card" key={item.key}>
              <div className="capability-head"><span>0{index + 1}</span><b>{item.key}</b></div>
              <h3>{item.title}</h3><p>{item.description}</p><small>{item.note}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section-panel">
        <div className="panel-heading"><div><Eyebrow>03 / NETWORK STRUCTURE</Eyebrow><h2>Organize the <span>shared space.</span></h2></div><p>The hierarchy gives protocol objects a parent scope. Authority and transfer policy are evaluated against this structure.</p></div>
        <div className="hierarchy-flow">
          {[
            ["01", "Spaces", "Governed top-level contexts"],
            ["02", "Regions", "Scoped communities inside a Space"],
            ["03", "Wallets", "Key-controlled value accounts"],
            ["04", "Tokens", "Three-dimensional value records"],
          ].map(([number, title, subtitle], i) => (
            <div className="hierarchy-level" key={title}>
              <span>{number}</span><div><strong>{title}</strong><small>{subtitle}</small></div>
              {i < 3 && <i><Icon name="chevron-down" size={14} /></i>}
            </div>
          ))}
        </div>
        <div className="vector-breakdown">
          <div><Eyebrow>VECTOR MODEL / 3 DIMENSIONS</Eyebrow><h3>Token vector</h3><p>Every token is represented as a three-dimensional vector. The current implementation permits transfers of the token dimension only.</p></div>
          <div className="vector-dimensions">
            <div className="dimension dimension-transfer"><span>DIMENSION 0</span><strong>Token</strong><small>Transferable value unit</small><b>TRANSFERABLE</b></div>
            <div className="dimension"><span>DIMENSION 1</span><strong>AuthRatio (AU)</strong><small>Protocol-governed authority ratio</small><b>NON-TRANSFERABLE</b></div>
            <div className="dimension"><span>DIMENSION 2</span><strong>Energy</strong><small>Protocol-governed energy capacity</small><b>NON-TRANSFERABLE</b></div>
          </div>
        </div>
      </section>

      <section className="section-panel">
        <div className="panel-heading"><div><Eyebrow>04 / FINALITY</Eyebrow><h2>Commit only after <span>verification.</span></h2></div><p>Signers validate proposals independently. A quorum certificate binds the decision to the network, signer set and proposal data.</p></div>
        <div className="quorum-card">
          <div className="quorum-number"><strong>66.67%</strong><span>Minimum approving weight</span><small>6,667 / 10,000 bps</small></div>
          <div className="quorum-explainer"><h3>Supermajority finality</h3><p>The default threshold is 6,667 basis points. In a four-signer equal-weight example, three signers are required to reach quorum. Signer membership is explicitly authorized; a full node does not automatically become a signer.</p><div className="quorum-bars"><i /><i /><i /><i className="bar-muted" /></div><small>Illustrative 3-of-4 equal-weight example · not live signer telemetry</small></div>
        </div>
      </section>
      <div className="next-step"><div><Eyebrow>CONTINUE</Eyebrow><strong>See how the pieces fit together.</strong></div><Button onClick={() => navigate("architecture")}>Explore architecture <Arrow /></Button></div>
    </div>
  );
}

function ArchitecturePage({ navigate }: { navigate: (id: PageId) => void }) {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="ARCHITECTURE / SYSTEM DESIGN"
        title="One authoritative engine. A verifiable network around it."
        description="The architecture separates source language, canonical protocol types, state transitions, consensus, storage, networking and developer interfaces. Only the Rust kernel owns authoritative state changes."
      />
      <section className="architecture-map section-panel">
        <div className="architecture-map-head"><Eyebrow>EXECUTION PATH</Eyebrow><span>FROM SOURCE TO SHARED STATE</span></div>
        <div className="architecture-pipeline">
          {[".vx / .vdx", "Compile", "Rust kernel", "BFT quorum", "Commit log"].map((step, index) => (
            <div className="pipeline-step" key={step}><span>0{index + 1}</span><strong>{step}</strong>{index < 4 && <i><Icon name="arrow-right" size={13} /></i>}</div>
          ))}
        </div>
        <p>Programs are parsed and validated, staged against a cloned state, independently recompiled and re-executed by signers, then committed with durable event history.</p>
      </section>

      <section className="architecture-list">
        <div className="architecture-list-heading"><Eyebrow>REPOSITORY MAP</Eyebrow><h2>Eight layers, <span>one protocol.</span></h2></div>
        {architecture.map((item) => (
          <article className="architecture-row" key={item.number}>
            <div className="architecture-row-number">{item.number}</div>
            <div className="architecture-row-main"><div className="architecture-row-title"><h3>{item.name}</h3><span>{item.label}</span></div><p>{item.description}</p><small>{item.detail}</small></div>
            <div className="architecture-row-path"><code>{item.path}</code><ExternalLink href={GITHUB_CORE + "/tree/main/" + item.path.split(" · ")[0]}><Arrow diagonal /></ExternalLink></div>
          </article>
        ))}
      </section>

      <section className="section-panel section-panel-compact">
        <div className="panel-heading"><div><Eyebrow>STATE AND HISTORY</Eyebrow><h2>Snapshots accelerate.<br /><span>Events remain the record.</span></h2></div><p>Committed events are the durable history. Snapshots and indexes support performance and recovery; deterministic replay rebuilds state from verified event sequences.</p></div>
        <div className="history-flow">
          <div><span>01</span><strong>Signed operation</strong><small>Identity + nonce + scope</small></div><i><Icon name="arrow-right" size={13} /></i>
          <div><span>02</span><strong>Kernel transition</strong><small>Validation + atomic apply</small></div><i><Icon name="arrow-right" size={13} /></i>
          <div><span>03</span><strong>Quorum commit</strong><small>Verified certificate</small></div><i><Icon name="arrow-right" size={13} /></i>
          <div><span>04</span><strong>Event history</strong><small>Replay + reconstruction</small></div>
        </div>
      </section>
      <div className="next-step"><div><Eyebrow>CONTINUE</Eyebrow><strong>Build with the official clients.</strong></div><Button onClick={() => navigate("developers")}>Open developer hub <Arrow /></Button></div>
    </div>
  );
}

function DevelopersPage({ navigate }: { navigate: (id: PageId) => void }) {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="DEVELOPERS / START HERE"
        title="Build on Vector Network."
        description="Run a local Sandbox, join as a participant, create protocol objects and verify state through the same signed operations used by the network."
        aside={<ExternalLink href={DOCS_QUICKSTART} className="intro-resource">Read the canonical quickstart <Arrow diagonal /></ExternalLink>}
      />
      <section className="developer-start section-panel">
        <div className="developer-start-copy"><Eyebrow>01 / LOCAL DEVELOPMENT</Eyebrow><h2>Bring up a four-node<br /><span>Sandbox locally.</span></h2><p>The Sandbox is a disposable development profile for exercising the node runtime and client workflows. It is not a public Live network.</p><div className="developer-requirements"><span>Rust stable</span><span>Node.js 22+</span><span>Python 3</span><span>Go 1.22+</span></div></div>
        <CodeBlock lines={quickstart} language="TERMINAL" title="LOCAL SANDBOX" />
      </section>

      <section className="section-panel">
        <div className="panel-heading"><div><Eyebrow>02 / LANGUAGE SDKs</Eyebrow><h2>Use your <span>preferred stack.</span></h2></div><p>All five SDKs are designed to connect to the same versioned node API and preserve protocol signing, canonical encoding and durable nonce requirements.</p></div>
        <div className="sdk-grid">
          {sdkCards.map((sdk, index) => (
            <article className="sdk-card" key={sdk.id}>
              <div className="sdk-card-top"><span>0{index + 1}</span><span className="sdk-mini-tag">SDK</span></div>
              <h3>{sdk.name}</h3><p>{sdk.detail}</p>
              <div className="sdk-card-footer"><code>{sdk.path}</code><ExternalLink href={GITHUB_CORE + "/tree/main/" + sdk.path}>Browse source <Arrow diagonal /></ExternalLink></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-panel developer-join">
        <div className="panel-heading"><div><Eyebrow>03 / CONNECT AND JOIN</Eyebrow><h2>A signed client <span>workflow.</span></h2></div><p>Clients verify the network identity before joining. Persist the generated identity securely — generating a new one on every restart creates another participant.</p></div>
        <CodeBlock language="TYPESCRIPT" title="CONNECT.TS" lines={[
          'import { ClientIdentity, VectorNetworkClient } from "./sdks/typescript/src/index.js";',
          '',
          'const identity = ClientIdentity.generate("my-app");',
          'const client = new VectorNetworkClient(',
          '  process.env.VNETWORK_ENDPOINT!,',
          '  identity,',
          '  process.env.VNETWORK_NETWORK_ID!,',
          ');',
          '',
          'const network = await client.connect();',
          'const participant = await client.join(["NETWORK"]);',
          'console.log({ network: network.network_id, participant });',
        ]} />
        <div className="security-inline"><span>KEY CUSTODY</span><p>Node, participant, wallet and signer keys are separate. Never send private keys or seed material to an LLM or hosted service. A model response is not protocol authorization.</p></div>
      </section>

      <section className="section-panel">
        <div className="panel-heading"><div><Eyebrow>04 / REFERENCE MATERIAL</Eyebrow><h2>Go deeper with <span>the source docs.</span></h2></div><p>Start with the quickstart, then move into the protocol, security requirements and operator guides as your integration grows.</p></div>
        <div className="resource-list">
          {usefulLinks.map((item, index) => <ExternalLink href={item.href} key={item.label} className="resource-link"><span>0{index + 1}</span><strong>{item.label}</strong><Arrow diagonal /></ExternalLink>)}
        </div>
      </section>
      <div className="next-step"><div><Eyebrow>OPERATORS</Eyebrow><strong>Ready to run a node or provision a network?</strong></div><Button onClick={() => navigate("operations")}>Open operations hub <Arrow /></Button></div>
    </div>
  );
}

function OperationsPage({ navigate }: { navigate: (id: PageId) => void }) {
  const checklist = [
    ["Independent signer operators", "Four signers must be controlled across separate operators and infrastructure failure domains."],
    ["One shared genesis", "Every node must load the same network ID, profile, protocol version and genesis commitment."],
    ["Approved transfer policy", "Every transfer scope needs an operator-approved drain policy; unconfigured scopes fail closed."],
    ["Public network reachability", "Provide DNS, reachable P2P addresses and TLS-protected RPC access."],
    ["Protected signing keys", "Use independent key custody, encrypted envelopes and hardware-backed or managed signing where available."],
    ["Monitoring and recovery", "Exercise backup restore, restart recovery, alerting and coordinated protocol upgrades before launch."],
  ];
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="OPERATIONS / NETWORK LIFECYCLE"
        title="Operate with clear boundaries."
        description="The network provides separate Sandbox, Beta and Live profiles. Each has different operational responsibilities; deployment manifests and passing CI do not replace external production controls."
        aside={<div className="operator-status"><span className="operator-status-dot" /> DOCUMENTATION VIEW<strong>Profiles and runbooks</strong><small>No live network status is implied</small></div>}
      />
      <section className="profile-grid profile-grid-large">
        {profileCards.map((profile) => (
          <article className={"profile-card profile-" + profile.tone} key={profile.code}>
            <div className="profile-top"><span>{profile.code}</span><i>{profile.badge}</i></div>
            <h3>{profile.name}</h3><p>{profile.description}</p>
            <div className="profile-bottom">{profile.code === "SANDBOX" ? "Four-node local development" : profile.code === "BETA" ? "Shared pre-release genesis" : "Permanent public-network profile"}</div>
          </article>
        ))}
      </section>
      <section className="section-panel live-gates">
        <div className="panel-heading"><div><Eyebrow>LIVE / PRE-LAUNCH GATES</Eyebrow><h2>Production is an <span>operational commitment.</span></h2></div><p>These are readiness requirements, not completed status indicators. The repository explicitly warns that a single-host topology is staging only.</p></div>
        <div className="gate-list">
          {checklist.map(([title, description], index) => (
            <div className="gate-row" key={title}><span className="gate-index">{String(index + 1).padStart(2, "0")}</span><span className="gate-unchecked" aria-hidden="true" /><div><strong>{title}</strong><p>{description}</p></div><span className="gate-required">REQUIRED</span></div>
          ))}
        </div>
        <div className="callout callout-warning"><strong>Do not mistake a deployment example for a live network.</strong><p>Four signer processes on one host or under one operator are not independent fault domains. Live readiness must be proven in the target infrastructure.</p></div>
      </section>
      <section className="section-panel">
        <div className="panel-heading"><div><Eyebrow>OPERATOR RESOURCES</Eyebrow><h2>Runbooks and <span>configuration.</span></h2></div><p>Use the matching runbook for provisioning, operations and incident recovery. Never commit generated keys, passphrases or environment-specific genesis data.</p></div>
        <div className="resource-list">
          {[
            ["Live deployment runbook", "https://github.com/Evechain/core/blob/main/docs/operations/LIVE_DEPLOYMENT.md"],
            ["Run a node", "https://github.com/Evechain/core/blob/main/docs/developers/RUN_A_NODE.md"],
            ["Node configuration", "https://github.com/Evechain/core/blob/main/docs/operations/NODE_CONFIGURATION.md"],
            ["Node recovery", "https://github.com/Evechain/core/blob/main/docs/operations/NODE_RECOVERY.md"],
            ["Public Beta deployment", "https://github.com/Evechain/core/blob/main/docs/operations/PUBLIC_BETA.md"],
          ].map(([label, href], index) => <ExternalLink href={href} key={label} className="resource-link"><span>0{index + 1}</span><strong>{label}</strong><Arrow diagonal /></ExternalLink>)}
        </div>
      </section>
      <div className="next-step"><div><Eyebrow>VERIFY AN ENDPOINT</Eyebrow><strong>Inspect a network you operate or trust.</strong></div><Button onClick={() => navigate("network")}>Open network console <Arrow /></Button></div>
    </div>
  );
}

type JsonRecord = Record<string, unknown>;
type NetworkResult = {
  baseUrl: string;
  health?: JsonRecord;
  readiness?: JsonRecord;
  info?: JsonRecord;
  status?: JsonRecord;
  consensus?: JsonRecord;
  errors: string[];
  checkedAt: string;
};

function displayValue(value: unknown): string {
  if (value === undefined || value === null || value === "") return "Not reported";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function NetworkConsole() {
  const [endpoint, setEndpoint] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<NetworkResult | null>(null);
  const [error, setError] = useState("");

  const readJson = async (url: string): Promise<JsonRecord> => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: controller.signal,
      });
      const raw = await response.text();
      let body: unknown = {};
      if (raw) {
        try {
          body = JSON.parse(raw) as unknown;
        } catch {
          body = { response_text: raw.slice(0, 2000) };
        }
      }
      const payload = body && typeof body === "object" && !Array.isArray(body)
        ? body as JsonRecord
        : { response: body };
      // Keep non-2xx payloads so unhealthy/readiness responses remain diagnosable.
      return { ...payload, _http_status: response.status, _http_ok: response.ok };
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const connect = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setResult(null);
    let base: URL;
    try {
      base = new URL(endpoint.trim());
      if (base.protocol !== "https:" && base.protocol !== "http:") throw new Error("Use an https:// or http:// endpoint.");
      if (base.username || base.password) throw new Error("Do not include credentials in the endpoint URL.");
      if (window.location.protocol === "https:" && base.protocol === "http:" && !["localhost", "127.0.0.1", "[::1]"].includes(base.hostname)) {
        throw new Error("Use HTTPS for public endpoints. Plain HTTP is allowed only for localhost during local development.");
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Enter a valid endpoint URL.");
      return;
    }
    const root = base.toString().replace(/\/+$/, "");
    setBusy(true);
    const paths = ["/healthz", "/readyz", "/v1/network/info", "/v1/network/status", "/v1/consensus/status"];
    const responses = await Promise.allSettled(paths.map((path) => readJson(root + path)));
    const errors = responses.map((item, index) => item.status === "rejected"
      ? paths[index] + ": " + (item.reason instanceof Error ? item.reason.message : "Request failed")
      : "");
    const values = responses.map((item) => item.status === "fulfilled" ? item.value : undefined);
    const data: NetworkResult = {
      baseUrl: root,
      health: values[0],
      readiness: values[1],
      info: values[2],
      status: values[3],
      consensus: values[4],
      errors: errors.filter(Boolean),
      checkedAt: new Date().toLocaleString(),
    };
    setResult(data);
    setBusy(false);
    if (values.every((value) => value === undefined)) {
      setError("No endpoint returned a response. Check the URL, node API availability and CORS policy.");
    }
  };

  const info = result?.info ?? {};
  const status = result?.status ?? {};
  const health = result?.health ?? {};
  const readiness = result?.readiness ?? {};
  const consensus = result?.consensus ?? {};
  const networkId = info.network_id ?? info.networkId ?? status.network_id ?? status.networkId ?? health.network_id;
  const protocol = info.protocol_version ?? info.protocolVersion ?? status.protocol_version ?? status.protocolVersion ?? health.protocol_version;
  const profile = info.profile ?? info.network_profile ?? status.profile ?? status.network_profile ?? health.profile;
  const height = status.height ?? status.block_height ?? status.committed_height ?? status.ledger_height ?? consensus.height ?? health.height;
  const probeResults = [
    ["Health", health, "/healthz"],
    ["Readiness", readiness, "/readyz"],
    ["Network info", info, "/v1/network/info"],
    ["Network status", status, "/v1/network/status"],
    ["Consensus status", consensus, "/v1/consensus/status"],
  ] as const;
  const httpFailures = probeResults.some(([, payload]) => payload._http_ok === false);
  const checkHasWarnings = Boolean(result && (result.errors.length > 0 || httpFailures));
  const responseLabel = (payload: JsonRecord, path: string) => {
    if (typeof payload._http_status === "number") return "HTTP " + payload._http_status;
    return result?.errors.some((item) => item.startsWith(path + ":")) ? "Request failed" : "Unavailable";
  };

  return (
    <section className="network-console">
      <div className="console-form-panel">
        <div className="console-icon"><Icon name="network" size={21} /></div>
        <Eyebrow>READ-ONLY ENDPOINT INSPECTOR</Eyebrow>
        <h2>Connect to a node<br /><span>you control.</span></h2>
        <p>Inspect the live health, readiness, network and consensus endpoints of a node you operate or trust. All requests are read-only; no signing keys or credentials are requested.</p>
        <form className="endpoint-form" onSubmit={connect}>
          <label htmlFor="rpc-endpoint">HTTP API endpoint</label>
          <div className="endpoint-input-wrap"><span><Icon name="arrow-up-right" size={13} /></span><input id="rpc-endpoint" type="url" value={endpoint} onChange={(event) => setEndpoint(event.target.value)} placeholder="https://rpc.your-network.example" required /></div>
          <button type="submit" className="button button-primary endpoint-submit" disabled={busy}>{busy ? "Checking endpoint…" : "Inspect endpoint"} <Arrow /></button>
        </form>
        {error && <div className="console-error" role="alert">{error}</div>}
        <div className="console-footnote"><span>PRIVACY</span>Requests are made directly from this browser to the endpoint you enter. The remote node must allow this site's origin through its CORS policy.</div>
      </div>
      <div className="console-results">
        {!result && !busy && (
          <div className="console-empty">
            <div className="empty-orbit"><i /><i /><i /></div>
            <strong>Connect to a node</strong>
            <p>Enter an API base URL to retrieve current health, readiness, network and consensus responses directly from that node.</p>
            <span>GET /healthz</span><span>GET /readyz</span><span>GET /v1/consensus/status</span>
          </div>
        )}
        {busy && <div className="console-empty console-loading"><div className="loading-ring" /><strong>Checking node operations</strong><p>Requesting five read-only endpoints and recording their HTTP responses.</p></div>}
        {result && (
          <div className="result-view">
            <div className="result-header"><div><span className={"result-status-dot" + (checkHasWarnings ? " result-status-warning" : "")} /><strong>{checkHasWarnings ? "CHECK COMPLETED WITH WARNINGS" : "NODE CHECK COMPLETED"}</strong></div><small>{result.checkedAt}</small></div>
            <div className="result-endpoint">{result.baseUrl}</div>
            <div className="result-metrics">
              <div><span>NETWORK ID</span><strong>{displayValue(networkId)}</strong></div>
              <div><span>PROFILE</span><strong>{displayValue(profile)}</strong></div>
              <div><span>PROTOCOL</span><strong>{displayValue(protocol)}</strong></div>
              <div><span>HEIGHT</span><strong>{displayValue(height)}</strong></div>
              <div><span>QUORUM THRESHOLD</span><strong>{displayValue(consensus.quorum_threshold_bps ?? consensus.quorumThresholdBps)}</strong></div>
            </div>
            <div className="endpoint-responses">
              {probeResults.map(([label, payload, path]) => (
                <details className="endpoint-detail" key={path}>
                  <summary><strong>{label}</strong><code>{path}</code><span>{responseLabel(payload, path)}</span></summary>
                  <pre>{Object.keys(payload).length ? JSON.stringify(payload, null, 2) : "No response data"}</pre>
                </details>
              ))}
            </div>
            {(result.errors.length > 0 || httpFailures) && (
              <div className="console-warnings">
                <strong>One or more node checks need attention</strong>
                {result.errors.map((item) => <p key={item}>{item}</p>)}
                {probeResults.filter(([, payload]) => payload._http_ok === false).map(([label, payload, path]) => (
                  <p key={path}>{label} returned HTTP {String(payload._http_status)}.</p>
                ))}
              </div>
            )}
            <div className="result-footnote">Read-only inspection · no transaction or signer operation was performed</div>
          </div>
        )}
      </div>
    </section>
  );
}

function NetworkPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="NETWORK / READ-ONLY CONSOLE"
        title="Inspect a network endpoint."
        description="Inspect live health, readiness, network identity, node status and consensus responses from an RPC endpoint you operate or trust. The site does not claim a public network status unless a real endpoint is configured and responds."
        aside={<div className="console-side-note"><span>GET ONLY</span><strong>Read-only requests</strong><small>Health · network info · status</small></div>}
      />
      <NetworkConsole />
      <section className="network-api-notes">
        <div><Eyebrow>API REFERENCE</Eyebrow><h2>Start with the <span>node endpoints.</span></h2></div>
        <div className="api-reference-list">
          <div><code>GET</code><span>/healthz</span><small>Health check</small></div>
          <div><code>GET</code><span>/readyz</span><small>Readiness check</small></div>
          <div><code>GET</code><span>/v1/network/info</span><small>Network identity and protocol</small></div>
          <div><code>GET</code><span>/v1/network/status</span><small>Network state and height</small></div>
          <div><code>GET</code><span>/v1/consensus/status</span><small>Signer set and quorum status</small></div>
          <div><code>GET</code><span>/v1/ws</span><small>WebSocket event stream</small></div>
        </div>
      </section>
    </div>
  );
}

function OrganizationPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="EVECHAIN / ORGANIZATION"
        title="A connected body of open-source work."
        description="The Evechain GitHub organization brings together the Vector Network implementation, its documentation and language tooling, agent work and supplementary security projects."
        aside={<ExternalLink href="https://github.com/Evechain" className="intro-resource">Explore Evechain on GitHub <Arrow diagonal /></ExternalLink>}
      />
      <section className="organization-overview">
        <div className="organization-statement"><Eyebrow>WHAT CONNECTS THE WORK</Eyebrow><h2>One shared protocol.<br /><span>Distinct projects and responsibilities.</span></h2></div>
        <p>Vector Network is the protocol foundation. Supporting repositories focus on documentation, language tooling, developer interfaces, device-side agents and security research. The core remains the authority for committed network state.</p>
      </section>
      <section className="repository-grid">
        {repositories.map((repo, index) => (
          <article className={"repository-card repo-" + repo.accent} key={repo.name}>
            <div className="repository-top"><span>0{index + 1} / PROJECT</span><ExternalLink href={repo.url}><Arrow diagonal /></ExternalLink></div>
            <span className="repository-category">{repo.category}</span>
            <h3>{repo.title}</h3><p>{repo.description}</p>
            <div className="repository-footer"><code>Evechain/{repo.name}</code><ExternalLink href={repo.url}>Open repository <Arrow diagonal /></ExternalLink></div>
          </article>
        ))}
      </section>
      <section className="section-panel organization-boundary">
        <div className="panel-heading"><div><Eyebrow>PROJECT BOUNDARIES</Eyebrow><h2>Architecture is not <span>just branding.</span></h2></div><p>These repositories have different roles. In particular, the Security repository is a separately maintained supplementary project; it is not represented here as an integrated core crate.</p></div>
        <div className="boundary-points">
          <div><span>01</span><strong>Core owns state</strong><p>Only the Rust protocol engine validates and commits authoritative transitions.</p></div>
          <div><span>02</span><strong>Tools expose interfaces</strong><p>SDKs, language tooling and Explorer clients submit or inspect protocol data.</p></div>
          <div><span>03</span><strong>Agents remain bounded</strong><p>Agent models cannot grant themselves permission or replace locally held signing keys.</p></div>
        </div>
      </section>
    </div>
  );
}

function SearchOverlay({
  open,
  close,
  navigate,
}: {
  open: boolean;
  close: () => void;
  navigate: (id: PageId) => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);
  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    const pages = navigation.map((item) => ({ label: item.label, detail: "Navigate to section", action: () => navigate(item.id), words: item.id }));
    const docs = usefulLinks.map((item) => ({ label: item.label, detail: "GitHub documentation", href: item.href, words: item.label }));
    return [...pages, ...docs].filter((item) => !q || (item.label + " " + item.detail + " " + item.words).toLowerCase().includes(q)).slice(0, 8);
  }, [query, navigate]);
  if (!open) return null;
  return (
    <div className="search-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className="search-modal" role="dialog" aria-modal="true" aria-label="Search Evechain">
        <div className="search-modal-input"><span><Icon name="search" size={18} /></span><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages, guides and concepts…" onKeyDown={(event) => { if (event.key === "Escape") close(); }} /><kbd>ESC</kbd></div>
        <div className="search-results">
          {results.map((result) => (
            "action" in result && result.action
              ? <button key={result.label} onClick={() => { result.action?.(); close(); }}><span className="search-result-glyph"><Icon name="compass" size={16} /></span><span><strong>{result.label}</strong><small>{result.detail}</small></span><Arrow /></button>
              : <a key={result.label} href={"href" in result ? result.href : "#"} target="_blank" rel="noreferrer" onClick={close}><span className="search-result-glyph"><Icon name="compass" size={16} /></span><span><strong>{result.label}</strong><small>{result.detail}</small></span><Arrow diagonal /></a>
          ))}
          {results.length === 0 && <div className="search-no-results">No matching pages. Try “SDK”, “Live” or “Agent”.</div>}
        </div>
        <div className="search-modal-footer"><span>SEARCH EVECHAIN</span><span>TAB NAVIGATE <i /> ENTER OPEN <i /> ESC CLOSE</span></div>
      </div>
    </div>
  );
}

function Footer({ navigate }: { navigate: (id: PageId) => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-main section-shell">
        <div className="footer-brand"><Wordmark onClick={() => navigate("home")} /><p>Building Vector Network — a deterministic, event-sourced Web4 protocol.</p></div>
        <div className="footer-column"><strong>EXPLORE</strong>{navigation.slice(1, 6).map((item) => <button key={item.id} onClick={() => navigate(item.id)}>{item.label}</button>)}</div>
        <div className="footer-column"><strong>DEVELOP</strong><ExternalLink href={DOCS_QUICKSTART}>Quickstart</ExternalLink><ExternalLink href="https://github.com/Evechain/core">Core repository</ExternalLink><ExternalLink href="https://github.com/Evechain/docs">Documentation</ExternalLink></div>
        <div className="footer-column"><strong>ORGANIZATION</strong><button onClick={() => navigate("organization")}>Projects</button><ExternalLink href="https://github.com/Evechain">GitHub</ExternalLink><ExternalLink href="https://github.com/Evechain/core/blob/main/SECURITY.md">Security policy</ExternalLink></div>
      </div>
      <div className="footer-bottom section-shell"><span>© {new Date().getFullYear()} EVECHAIN</span><span>VECTOR NETWORK / WEB4</span><span>OPEN SOURCE · NETWORK INFRASTRUCTURE</span></div>
    </footer>
  );
}

export default function App() {
  const { route, navigate } = useRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      const saved = window.localStorage.getItem("evechain-theme");
      if (saved === "dark" || saved === "light") return saved;
      return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("evechain-theme", theme);
    } catch {
      // The interface remains usable when browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const content = (() => {
    switch (route) {
      case "protocol": return <ProtocolPage navigate={navigate} />;
      case "architecture": return <ArchitecturePage navigate={navigate} />;
      case "developers": return <DevelopersPage navigate={navigate} />;
      case "operations": return <OperationsPage navigate={navigate} />;
      case "network": return <NetworkPage />;
      case "organization": return <OrganizationPage />;
      default: return <HomePage navigate={navigate} />;
    }
  })();

  return (
    <div className="app-frame">
      <Header
        route={route}
        navigate={navigate}
        onSearch={() => setSearchOpen(true)}
        theme={theme}
        toggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")}
      />
      <main key={route} className={route === "home" ? "route-content route-home" : "route-content"}>
        {content}
      </main>
      <Footer navigate={navigate} />
      <SearchOverlay open={searchOpen} close={() => setSearchOpen(false)} navigate={navigate} />
      <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><Icon name="arrow-up" size={16} /></button>
    </div>
  );
}
