import { SITE, LINKS } from "../content/shared.mjs";

const icon = (name, cls = "icon") =>
  `<svg class="${cls}" width="24" height="24" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

const SPRITE = `
<svg class="sprite" aria-hidden="true" hidden>
  <symbol id="i-mu" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 7v12.2c0 2.2-1.2 3.4-2.9 3.4-1.2 0-2.1-.6-2.6-1.5"/><path d="M6.8 7v4.2c0 4.4 2.3 6.8 5.2 6.8s5.2-2.4 5.2-6.8V7"/></g></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
  <symbol id="i-play" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></symbol>
  <symbol id="i-external" viewBox="0 0 24 24"><path d="M14 5h5v5"/><path d="M19 5 10 14"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3.4 9.1-7 10-3.6-.9-7-5-7-10V6l7-3Z"/><path d="m9.2 12.2 1.9 1.9 3.7-4"/></symbol>
  <symbol id="i-wave" viewBox="0 0 24 24"><path d="M3 12h2"/><path d="M7 8v8"/><path d="M11 4v16"/><path d="M15 7v10"/><path d="M19 10v4"/><path d="M21 12h0"/></symbol>
  <symbol id="i-code" viewBox="0 0 24 24"><path d="m8 16-4-4 4-4"/><path d="m16 8 4 4-4 4"/><path d="m14 5-4 14"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol>
  <symbol id="i-lyrics" viewBox="0 0 24 24"><path d="M4 6h16"/><path d="M4 12h11"/><path d="M4 18h7"/><circle cx="18" cy="16" r="2.5"/><path d="M20.5 16V10"/></symbol>
  <symbol id="i-spark" viewBox="0 0 24 24"><path d="m12 3 1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></symbol>
  <symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></symbol>
  <symbol id="i-send" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></symbol>
  <symbol id="i-disc" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3a9 9 0 0 1 9 9"/></symbol>
  <symbol id="i-archive" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></symbol>
  <symbol id="i-android" viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="3"/><path d="M10 17h4"/></symbol>
  <symbol id="i-terminal" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M12 15h5"/></symbol>
</svg>`;

function resolveHref(href, opts) {
  return href === "#player" && opts && opts.playerHref ? opts.playerHref : href;
}

function renderEqBars(cls = "eq") {
  return `<span class="${cls}" aria-hidden="true"><span></span><span></span><span></span><span></span></span>`;
}

function renderHeader(c, alt, opts) {
  const links = c.nav.links
    .map((l) => `<li><a class="nav__link" href="${resolveHref(l.href, opts)}">${l.label}</a></li>`)
    .join("");
  return `
<div class="scroll-progress" aria-hidden="true"><span class="scroll-progress__bar" id="scroll-bar"></span></div>
<header class="site-header" id="site-header">
  <div class="nav-shell">
    <a class="brand" href="#top" aria-label="${c.nav.home}">
      <span class="brand__tile"><svg class="brand__mark" width="22" height="22" aria-hidden="true"><use href="#i-mu"></use></svg></span>
      ${c.wordmark === false ? "" : `<span class="brand__word">${c.brand}</span>`}
    </a>
    <nav class="nav" aria-label="${c.nav.ariaLabel}">
      <ul class="nav__list">${links}</ul>
    </nav>
    <div class="site-header__end">
      <a class="lang" href="${alt.href}" hreflang="${alt.lang}" lang="${alt.lang}">${alt.label}</a>
      <a class="btn btn--primary btn--sm header-cta" href="${resolveHref(c.nav.cta.href, opts)}">${c.nav.cta.label}</a>
      <details class="menu">
        <summary class="menu__toggle" aria-label="${c.nav.menu}">${icon("menu", "icon icon--20")}</summary>
        <nav class="menu__panel" aria-label="${c.nav.ariaLabel}">
          <ul class="menu__list">${links}</ul>
          <a class="btn btn--primary menu__cta" href="${resolveHref(c.nav.cta.href, opts)}">${c.nav.cta.label}</a>
        </nav>
      </details>
    </div>
  </div>
</header>`;
}

function renderHero(c, opts) {
  const h = c.hero;
  const trust = h.trust
    .map((t) => `<li class="hero__trust-item">${icon(t.icon, "icon icon--16")}<span>${t.label}</span></li>`)
    .join("");
  const chips = h.chips
    .map(
      (ch, i) =>
        `<div class="hero__chip hero__chip--${i + 1}" aria-hidden="true">${icon(ch.icon, "icon icon--16")}<span>${ch.label}</span></div>`
    )
    .join("");
  return `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__backdrop" aria-hidden="true">
    <div class="hero__orb hero__orb--a"></div>
    <div class="hero__orb hero__orb--b"></div>
    <div class="hero__grid-lines"></div>
    <canvas class="hero__wave" id="hero-wave"></canvas>
  </div>
  <div class="container hero__content">
    <div class="hero__copy">
      <p class="hero__badge reveal">${renderEqBars("eq")}<span>${h.badge}</span></p>
      <h1 id="hero-title" class="hero__title reveal" style="--i:1">
        <span class="hero__title-line">${h.titleLead}</span>
        <span class="hero__title-line text-accent">${h.titleAccent}</span>
      </h1>
      <p class="hero__lead reveal" style="--i:2">${h.lead}</p>
      <div class="hero__actions reveal" style="--i:3">
        <a class="btn btn--primary btn--lg btn--shine" href="${resolveHref(h.primary.href, opts)}">${icon("download", "icon icon--18")}<span>${h.primary.label}</span></a>
        <a class="btn btn--glass btn--lg" href="${resolveHref(h.secondary.href, opts)}">${icon("play", "icon icon--16")}<span>${h.secondary.label}</span></a>
      </div>
      <ul class="hero__trust reveal" style="--i:4">${trust}</ul>
    </div>
    <div class="hero__stage reveal" id="hero-stage" style="--i:3">
      <div class="stage-glow" aria-hidden="true"></div>
      <div class="hero__stage-inner" id="hero-tilt">
        <figure class="device-window hero__desktop">
          <div class="device-window__bar" aria-hidden="true">
            <span class="dot"></span><span class="dot"></span><span class="dot"></span>
            <span class="device-window__label">Muify · Linux</span>
          </div>
          <img src="/assets/screenshots/linux-home.webp" width="1440" height="900" alt="${h.altDesktop}" fetchpriority="high" decoding="async">
        </figure>
        <figure class="device-phone hero__phone">
          <div class="device-phone__notch" aria-hidden="true"></div>
          <img src="/assets/screenshots/android-now-playing.webp" width="720" height="1600" alt="${h.altPhone}" fetchpriority="high" decoding="async">
        </figure>
        ${chips}
      </div>
    </div>
  </div>
</section>`;
}

function renderMarquee(c) {
  const items = c.marquee
    .map((m) => `<span class="marquee__item"><span class="marquee__dot" aria-hidden="true"></span>${m}</span>`)
    .join("");
  return `
<div class="marquee" aria-label="Capabilities">
  <div class="marquee__track">
    <div class="marquee__group">${items}</div>
    <div class="marquee__group" aria-hidden="true">${items}</div>
  </div>
</div>`;
}

function renderExperience(c) {
  const e = c.experience;
  const tabBtns = e.tabs
    .map(
      (t, i) =>
        `<button type="button" role="tab" class="exp-tab${i === 0 ? " is-active" : ""}" id="tab-${t.id}" aria-selected="${i === 0 ? "true" : "false"}" aria-controls="panel-${t.id}" data-exp-tab="${i}">${icon(t.icon, "icon icon--18")}<span>${t.label}</span></button>`
    )
    .join("");

  const [t0, t1, t2] = e.tabs;
  const bullets = (arr) =>
    `<ul class="exp-panel__list">${arr.map((b) => `<li>${icon("check", "icon icon--16")}<span>${b}</span></li>`).join("")}</ul>`;
  const lyricRows = t0.lyricPreview
    .map(
      (l) =>
        `<div class="lyric-card__line${l.active ? " is-active" : ""}"><span class="lyric-card__time num">${l.time}</span><span>${l.text}</span></div>`
    )
    .join("");

  return `
<section id="experience" class="section experience" aria-labelledby="experience-title">
  <div class="container">
    <div class="section-head section-head--center reveal">
      <h2 id="experience-title" class="section-title">${e.title}</h2>
      <p class="lead">${e.lead}</p>
    </div>
    <div class="exp-tabs reveal" role="tablist" aria-label="${e.title}" style="--i:1">${tabBtns}</div>
    <div class="exp-panels reveal" style="--i:2">
      <div class="exp-panel is-active" role="tabpanel" id="panel-${t0.id}" aria-labelledby="tab-${t0.id}" data-exp-panel="0">
        <div class="exp-panel__copy">
          <h3 class="exp-panel__title">${t0.heading}</h3>
          <p class="exp-panel__body">${t0.body}</p>
          ${bullets(t0.bullets)}
          <div class="lyric-card" aria-hidden="true">${lyricRows}</div>
        </div>
        <div class="exp-panel__visual exp-panel__visual--phone">
          <figure class="device-phone device-phone--lg">
            <div class="device-phone__notch" aria-hidden="true"></div>
            <img src="/assets/screenshots/android-now-playing.webp" width="720" height="1600" alt="${t0.alt}" loading="lazy" decoding="async">
          </figure>
        </div>
      </div>

      <div class="exp-panel" role="tabpanel" id="panel-${t1.id}" aria-labelledby="tab-${t1.id}" data-exp-panel="1" hidden>
        <div class="exp-panel__copy">
          <h3 class="exp-panel__title">${t1.heading}</h3>
          <p class="exp-panel__body">${t1.body}</p>
          ${bullets(t1.bullets)}
        </div>
        <div class="exp-panel__visual exp-panel__visual--stack">
          <figure class="stack-shot stack-shot--back">
            <img src="/assets/screenshots/android-home-crop.webp" width="900" height="533" alt="${t1.altSecondary}" loading="lazy" decoding="async">
          </figure>
          <figure class="stack-shot stack-shot--front">
            <img src="/assets/screenshots/android-library-crop.webp" width="900" height="533" alt="${t1.altPrimary}" loading="lazy" decoding="async">
          </figure>
        </div>
      </div>

      <div class="exp-panel" role="tabpanel" id="panel-${t2.id}" aria-labelledby="tab-${t2.id}" data-exp-panel="2" hidden>
        <div class="exp-panel__copy">
          <h3 class="exp-panel__title">${t2.heading}</h3>
          <p class="exp-panel__body">${t2.body}</p>
          ${bullets(t2.bullets)}
        </div>
        <div class="exp-panel__visual exp-panel__visual--desktop">
          <figure class="device-window">
            <div class="device-window__bar" aria-hidden="true">
              <span class="dot"></span><span class="dot"></span><span class="dot"></span>
              <span class="device-window__label">Muify · Library</span>
            </div>
            <img src="/assets/screenshots/linux-library.webp" width="1440" height="900" alt="${t2.alt}" loading="lazy" decoding="async">
          </figure>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

function renderFeatures(c) {
  const f = c.features;
  const stats = f.stats.items
    .map(
      (st) =>
        `<div class="stat-item"><span class="stat-item__value num" data-count="${st.value}" data-suffix="${st.suffix}">${st.value}${st.suffix}</span><span class="stat-item__label">${st.label}</span></div>`
    )
    .join("");
  const bars = Array.from({ length: 24 }, (_, i) => {
    const h = [28, 44, 62, 38, 76, 92, 54, 84, 48, 70, 96, 60, 42, 78, 88, 52, 66, 94, 46, 72, 58, 40, 64, 34][i];
    return `<span style="--h:${h}%;--d:${(i % 7) * 0.14}s"></span>`;
  }).join("");
  const lyricLines = f.lyrics.lines
    .map((line, i) => `<p class="mini-lyrics__line${i === 1 ? " is-active" : ""}">${line}</p>`)
    .join("");

  return `
<section id="features" class="section features" aria-labelledby="features-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <h2 id="features-title" class="section-title">${f.title}</h2>
      <p class="lead">${f.lead}</p>
    </div>
    <div class="bento">
      <article class="bento-card bento-card--span7 bento-card--engine reveal" data-spotlight>
        <div class="bento-card__icon">${icon(f.engine.icon, "icon icon--22")}</div>
        <h3 class="bento-card__title">${f.engine.title}</h3>
        <p class="bento-card__body">${f.engine.body}</p>
        <div class="wave-bars" aria-hidden="true">${bars}</div>
        <p class="bento-card__tag">${f.engine.tag}</p>
      </article>

      <article class="bento-card bento-card--span5 bento-card--stats reveal" style="--i:1" data-spotlight>
        <div class="stat-grid">${stats}</div>
        <p class="bento-card__body">${f.stats.note}</p>
      </article>

      <article class="bento-card bento-card--span4 reveal" style="--i:1" data-spotlight>
        <div class="bento-card__icon">${icon(f.lyrics.icon, "icon icon--22")}</div>
        <h3 class="bento-card__title">${f.lyrics.title}</h3>
        <p class="bento-card__body">${f.lyrics.body}</p>
        <div class="mini-lyrics" aria-hidden="true">${lyricLines}</div>
      </article>

      <article class="bento-card bento-card--span4 reveal" style="--i:2" data-spotlight>
        <div class="bento-card__icon">${icon(f.enrichment.icon, "icon icon--22")}</div>
        <h3 class="bento-card__title">${f.enrichment.title}</h3>
        <p class="bento-card__body">${f.enrichment.body}</p>
        <div class="cover-fan" aria-hidden="true">
          <img src="/assets/screenshots/android-home-crop.webp" width="900" height="533" alt="" loading="lazy" decoding="async">
        </div>
      </article>

      <article class="bento-card bento-card--span4 bento-card--os reveal" style="--i:3" data-spotlight>
        <div class="bento-card__icon">${icon(f.opensource.icon, "icon icon--22")}</div>
        <h3 class="bento-card__title">${f.opensource.title}</h3>
        <p class="bento-card__body">${f.opensource.body}</p>
        <a class="link-arrow" href="${f.opensource.link.href}" rel="noopener"><span>${f.opensource.link.label}</span>${icon("arrow", "icon icon--16")}</a>
      </article>
    </div>
  </div>
</section>`;
}

function renderSources(c) {
  const s = c.sources;
  const rows = s.items
    .map(
      (it, i) => `
      <button type="button" class="source-item${i === 0 ? " is-active" : ""}" data-source-idx="${i}" data-source-status="${it.status}" aria-pressed="${i === 0 ? "true" : "false"}">
        <span class="source-item__icon">${icon(it.icon, "icon icon--20")}</span>
        <span class="source-item__text">
          <span class="source-item__term">${it.term}</span>
          <span class="source-item__desc">${it.desc}</span>
        </span>
      </button>`
    )
    .join("");
  return `
<section id="sources" class="section theme-light sources" aria-labelledby="sources-title">
  <div class="container sources__grid">
    <div class="sources__copy">
      <div class="section-head reveal">
        <h2 id="sources-title" class="section-title">${s.title}</h2>
        <p class="lead">${s.lead}</p>
      </div>
      <div class="source-list reveal" style="--i:1">${rows}</div>
    </div>
    <div class="sources__visual reveal" style="--i:2">
      <div class="sources__ring" aria-hidden="true"></div>
      <figure class="device-phone device-phone--sources">
        <div class="device-phone__notch" aria-hidden="true"></div>
        <img src="/assets/screenshots/android-sources.webp" width="720" height="1600" alt="${s.alt}" loading="lazy" decoding="async">
      </figure>
      <div class="source-toast" id="source-toast" aria-live="polite">
        <span class="pulse-dot" aria-hidden="true"></span>
        <span id="source-toast-text">${s.items[0].status}</span>
      </div>
    </div>
  </div>
</section>`;
}

function renderDownload(c, opts) {
  const d = c.download;
  const linuxFiles = d.linux.files
    .map((f) => `<a class="btn btn--outline-light btn--sm" href="${f.href}">${icon("download", "icon icon--16")}<span>${f.label}</span></a>`)
    .join("");
  return `
<section id="download" class="section theme-signal download" aria-labelledby="download-title">
  <div class="download__rings" aria-hidden="true"></div>
  <div class="container download__inner">
    <div class="section-head section-head--center reveal">
      <h2 id="download-title" class="section-title">${d.title}</h2>
      <p class="lead">${d.lead}</p>
    </div>

    <div class="dl-grid">
      <article class="dl-card reveal" data-spotlight>
        <div class="dl-card__head">
          <span class="dl-card__icon">${icon(d.android.icon, "icon icon--24")}</span>
          <span class="dl-card__badge num">${d.android.badge}</span>
        </div>
        <h3 class="dl-card__title">${d.android.title}</h3>
        <p class="dl-card__desc">${d.android.desc}</p>
        <div class="dl-card__actions">
          <a class="btn btn--primary btn--shine" href="${d.android.href}">${icon("download", "icon icon--18")}<span>${d.android.button}</span></a>
          <a class="link-arrow link-arrow--light" href="${d.android.releasesHref}" rel="noopener"><span>${d.android.releases}</span>${icon("external", "icon icon--16")}</a>
        </div>
      </article>

      <article class="dl-card reveal" style="--i:1" data-spotlight>
        <div class="dl-card__head">
          <span class="dl-card__icon">${icon(d.linux.icon, "icon icon--24")}</span>
          <span class="dl-card__badge num">${d.linux.badge}</span>
        </div>
        <h3 class="dl-card__title">${d.linux.title}</h3>
        <p class="dl-card__desc">${d.linux.desc}</p>
        <p class="dl-card__label">${d.linux.installLabel}</p>
        <div class="terminal">
          <span class="terminal__prompt" aria-hidden="true">$</span>
          <code class="terminal__cmd" id="install-cmd">${d.linux.command}</code>
          <button class="copy" type="button" id="copy-install" data-copy="${d.linux.copy}" data-copied="${d.linux.copied}">
            ${icon("copy", "icon icon--16 copy__copy")}${icon("check", "icon icon--16 copy__check")}<span class="copy__label">${d.linux.copy}</span>
          </button>
        </div>
        <div class="dl-card__files">${linuxFiles}
          <a class="link-arrow link-arrow--light" href="${d.linux.releasesHref}" rel="noopener"><span>${d.linux.releases}</span>${icon("external", "icon icon--16")}</a>
        </div>
      </article>
    </div>

    <div class="wp-banner reveal" style="--i:2">
      <div class="wp-banner__copy">
        <span class="wp-banner__badge">${renderEqBars("eq eq--sm")}<span>${d.webplayer.badge}</span></span>
        <h3 class="wp-banner__title">${d.webplayer.title}</h3>
        <p class="wp-banner__desc">${d.webplayer.desc}</p>
      </div>
      <a class="btn btn--primary btn--lg btn--shine" href="${resolveHref("#player", opts)}">${icon("play", "icon icon--16")}<span>${d.webplayer.cta}</span></a>
    </div>

    <p class="dl-source reveal">
      <span>${d.source.lead}</span>
      <a href="${LINKS.android}" rel="noopener">${d.source.android}</a>
      <a href="${LINKS.linux}" rel="noopener">${d.source.linux}</a>
    </p>
  </div>
</section>`;
}

function renderSupport(c) {
  const s = c.faq;
  const items = s.items
    .map(
      (it, i) =>
        `<details class="faq__item"${i === 0 ? " data-faq-first" : ""}><summary class="faq__q"><span>${it.q}</span><span class="faq__plus" aria-hidden="true"></span></summary><div class="faq__body"><p class="faq__a" data-faq="${i}"></p></div></details>`
    )
    .join("");
  const faqData = JSON.stringify(s.items.map((it) => it.a)).replace(/</g, "\\u003c");
  const staticItems = s.items
    .map((it) => `<div class="faq__staticitem"><p class="faq__staticq">${it.q}</p><p class="faq__a">${it.a}</p></div>`)
    .join("");
  return `
<section id="support" class="section support" aria-labelledby="support-title">
  <div class="container support__grid">
    <div class="support__aside">
      <h2 id="support-title" class="section-title reveal">${s.title}</h2>
      <p class="lead reveal" style="--i:1">${s.lead}</p>
      <div class="contact reveal" style="--i:2" data-spotlight>
        <p class="contact__status"><span class="pulse-dot" aria-hidden="true"></span><span>${s.contact.status}</span></p>
        <p class="contact__label">${s.contact.label}</p>
        <a class="contact__handle" href="${s.contact.href}" rel="noopener">${s.contact.handle}</a>
        <p class="contact__note">${s.contact.note}</p>
        <a class="link-arrow" href="${s.contact.githubHref}" rel="noopener"><span>${s.contact.githubLabel}</span>${icon("arrow", "icon icon--16")}</a>
      </div>
    </div>
    <div class="faq reveal" style="--i:1">
      ${items}
      <script type="application/json" id="faq-data">${faqData}</script>
    </div>
  </div>
  <noscript>
    <div class="container">
      <div class="faq faq--static">${staticItems}</div>
    </div>
  </noscript>
</section>`;
}

function renderFooter(c, alt) {
  const f = c.footer;
  const links = f.links
    .map((l) => `<li><a class="site-footer__link" href="${l.href}" rel="noopener">${l.label}</a></li>`)
    .join("");
  return `
<footer class="site-footer">
  <div class="site-footer__rule" aria-hidden="true"></div>
  <div class="container">
    <div class="site-footer__top">
      <p class="site-footer__mark" aria-hidden="true">
        <span class="site-footer__tile"><svg class="site-footer__mu"><use href="#i-mu"></use></svg></span>
        ${c.wordmark === false ? "" : `<span>${c.brand}</span>`}
      </p>
      <div class="site-footer__nav">
        <ul class="site-footer__links">${links}</ul>
        <div class="site-footer__meta">
          <a class="site-footer__link" href="${f.license.href}" rel="noopener">${f.license.label}</a>
          <a class="lang lang--footer" href="${alt.href}" hreflang="${alt.lang}" lang="${alt.lang}">${alt.label}</a>
        </div>
      </div>
    </div>
    <p class="site-footer__tagline">${f.tagline}</p>
    <p class="site-footer__credits" data-credits>${f.credits}</p>
  </div>
</footer>`;
}

export function renderPage(c, opts) {
  const alt = opts.alt;
  const canonical = opts.canonical;
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Muify",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Android 8.0+, Linux",
    url: SITE[c.lang].url,
    license: "https://opensource.org/license/mit",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    sameAs: [LINKS.github, LINKS.android, LINKS.linux],
  };
  const preloadFont = `<link rel="preload" href="/assets/fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`;

  return `<!doctype html>
<html lang="${c.lang}" dir="${c.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${c.meta.title}</title>
  <meta name="description" content="${c.meta.description}">
  <meta name="theme-color" content="#060907">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${SITE.en.url}">
  <link rel="alternate" hreflang="fa" href="${SITE.fa.url}">
  <link rel="alternate" hreflang="x-default" href="${SITE.en.url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Muify">
  <meta property="og:title" content="${c.meta.title}">
  <meta property="og:description" content="${c.meta.description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE[c.lang].ogImage}">
  <meta property="og:locale" content="${c.lang === "fa" ? "fa_IR" : "en_US"}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/brand/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="icon" href="/assets/brand/favicon-16.png" sizes="16x16" type="image/png">
  <link rel="apple-touch-icon" href="/assets/brand/muify-icon-192.png">
  ${preloadFont}
  <link rel="preload" as="image" href="/assets/screenshots/linux-home.webp" media="(min-width: 60.01rem)" fetchpriority="high">
  <link rel="preload" as="image" href="/assets/screenshots/android-now-playing.webp" media="(max-width: 60rem)" fetchpriority="high">
  <link rel="stylesheet" href="${opts.base || "/"}styles/site.css">
  <script>document.documentElement.classList.add("js");</script>
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body id="top">
  <a class="skip" href="#main">${c.nav.skip}</a>
  ${SPRITE}
  ${renderHeader(c, alt, opts)}
  <main id="main">
${renderHero(c, opts)}
${renderMarquee(c)}
${renderExperience(c)}
${renderFeatures(c)}
${renderSources(c)}
${renderDownload(c, opts)}
${renderSupport(c)}
  </main>
  ${renderFooter(c, alt)}
  <script src="${opts.base || "/"}scripts/site.js" defer></script>
</body>
</html>
`;
}
