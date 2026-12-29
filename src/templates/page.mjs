import { SITE, LINKS } from "../content/shared.mjs";

const icon = (name, cls = "icon") =>
  `<svg class="${cls}" width="24" height="24" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

const SPRITE = `
<svg class="sprite" aria-hidden="true" hidden>
  <symbol id="i-mu" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 7v12.2c0 2.2-1.2 3.4-2.9 3.4-1.2 0-2.1-.6-2.6-1.5"/><path d="M6.8 7v4.2c0 4.4 2.3 6.8 5.2 6.8s5.2-2.4 5.2-6.8V7"/></g></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
</svg>`;

function resolveHref(href, opts) {
  return href === "#player" && opts && opts.playerHref ? opts.playerHref : href;
}

function renderHeader(c, alt, opts) {
  const links = c.nav.links
    .map((l) => `<li><a class="nav__link" href="${resolveHref(l.href, opts)}">${l.label}</a></li>`)
    .join("");
  return `
<header class="site-header theme-field">
  <div class="container site-header__inner">
    <a class="brand" href="#top" aria-label="${c.nav.home}">
      <svg class="brand__mark" width="28" height="28" aria-hidden="true"><use href="#i-mu"></use></svg>
      ${c.wordmark === false ? "" : `<span class="brand__word">${c.brand}</span>`}
    </a>
    <nav class="nav" aria-label="${c.nav.ariaLabel}">
      <ul class="nav__list">${links}</ul>
    </nav>
    <div class="site-header__end">
      <a class="lang" href="${alt.href}" hreflang="${alt.lang}" lang="${alt.lang}">${alt.label}</a>
      <details class="menu">
        <summary class="menu__toggle">${icon("menu", "icon icon--20")}<span>${c.nav.menu}</span></summary>
        <nav class="menu__panel" aria-label="${c.nav.ariaLabel}">
          <ul class="menu__list">${links}</ul>
        </nav>
      </details>
    </div>
  </div>
</header>`;
}

function renderHero(c, opts) {
  const h = c.hero;
  return `
<section class="hero theme-field" aria-labelledby="hero-title">
  <div class="container hero__band">
    <h1 id="hero-title" class="hero__title reveal">${h.title}</h1>
    <div class="hero__side reveal" style="--i:1">
      <p class="hero__lead">${h.lead}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="${resolveHref(h.primary.href, opts)}">${h.primary.label}</a>
        <a class="btn btn--ghost" href="${resolveHref(h.secondary.href, opts)}">${h.secondary.label}</a>
      </div>
    </div>
  </div>
  <div class="hero__stage">
    <div class="container hero__stage-inner">
      <figure class="hero__desktop reveal" style="--i:2">
        <img src="/assets/screenshots/linux-home.webp" width="1440" height="900" alt="${h.altDesktop}" fetchpriority="high" decoding="async">
      </figure>
      <figure class="hero__phone reveal" style="--i:3">
        <img src="/assets/screenshots/android-now-playing.webp" width="720" height="1600" alt="${h.altPhone}" fetchpriority="high" decoding="async">
      </figure>
    </div>
  </div>
</section>`;
}

function renderWhy(c) {
  const w = c.why;
  const lines = w.title.map((line) => `<span class="why__line">${line}</span>`).join("\n        ");
  return `
<section id="why" class="section why" aria-labelledby="why-title">
  <svg class="why__glyph" aria-hidden="true"><use href="#i-mu"></use></svg>
  <div class="container why__grid">
    <h2 id="why-title" class="why__title reveal">${lines}</h2>
    <div class="why__side reveal" style="--i:1">
      <p class="why__body">${w.body}</p>
      <a class="link link--underline" href="${w.link.href}">${w.link.label}</a>
    </div>
  </div>
</section>`;
}

function renderFiles(c) {
  const f = c.files;
  const rows = f.items
    .map((it) => `<div class="facts__row"><dt class="facts__term">${it.term}</dt><dd class="facts__desc">${it.desc}</dd></div>`)
    .join("\n          ");
  return `
<section id="files" class="section theme-light files" aria-labelledby="files-title">
  <div class="container files__grid">
    <div class="files__copy">
      <h2 id="files-title" class="section-title reveal">${f.title}</h2>
      <p class="lead reveal" style="--i:1">${f.lead}</p>
      <dl class="facts reveal" style="--i:2">
          ${rows}
      </dl>
    </div>
    <figure class="files__shot sleeve reveal" style="--i:2">
      <img src="/assets/screenshots/android-sources.webp" width="720" height="1600" alt="${f.alt}" loading="lazy" decoding="async">
    </figure>
  </div>
</section>`;
}

function renderOrganize(c) {
  const o = c.organize;
  return `
<section id="organize" class="section organize" aria-labelledby="organize-title">
  <div class="container">
    <div class="section-head section-head--split">
      <h2 id="organize-title" class="section-title reveal">${o.title}</h2>
      <p class="lead reveal" style="--i:1">${o.lead}</p>
    </div>
    <div class="bento">
      <figure class="bento__tile bento__shot reveal">
        <img src="/assets/screenshots/android-library-crop.webp" width="900" height="533" alt="${o.altLibrary}" loading="lazy" decoding="async">
      </figure>
      <div class="bento__tile bento__text reveal" style="--i:1">
        <h3 class="bento__title">${o.tiles[0].title}</h3>
        <p class="bento__body">${o.tiles[0].body}</p>
      </div>
      <div class="bento__tile bento__text reveal" style="--i:2">
        <h3 class="bento__title">${o.tiles[1].title}</h3>
        <p class="bento__body">${o.tiles[1].body}</p>
      </div>
      <figure class="bento__tile bento__shot reveal" style="--i:3">
        <img src="/assets/screenshots/android-home-crop.webp" width="900" height="533" alt="${o.altHome}" loading="lazy" decoding="async">
      </figure>
    </div>
  </div>
</section>`;
}

function renderLinux(c) {
  const l = c.linux;
  const facts = l.facts
    .map((f) => `<div class="lfacts__item"><dt class="lfacts__term">${f.term}</dt><dd class="lfacts__desc">${f.desc}</dd></div>`)
    .join("\n        ");
  return `
<section id="linux" class="section theme-light linux" aria-labelledby="linux-title">
  <div class="container">
    <div class="section-head section-head--split">
      <h2 id="linux-title" class="section-title reveal">${l.title}</h2>
      <p class="lead reveal" style="--i:1">${l.lead}</p>
    </div>
    <figure class="linux__shot reveal" style="--i:1">
      <img src="/assets/screenshots/linux-library.webp" width="1440" height="900" alt="${l.alt}" loading="lazy" decoding="async">
    </figure>
    <dl class="lfacts reveal" style="--i:2">
        ${facts}
    </dl>
  </div>
</section>`;
}

function renderDownload(c) {
  const d = c.download;
  const files = d.linux.files
    .map((f) => `<a class="link link--underline" href="${f.href}">${f.label}</a>`)
    .join("\n            ");
  return `
<section id="download" class="section theme-field download" aria-labelledby="download-title">
  <div class="container">
    <div class="section-head section-head--split">
      <h2 id="download-title" class="section-title reveal">${d.title}</h2>
      <p class="lead reveal" style="--i:1">${d.lead}</p>
    </div>
    <div class="dl">
      <div class="dl__col reveal">
        <h3 class="dl__title">${d.android.title}</h3>
        <p class="dl__desc">${d.android.desc}</p>
        <div class="dl__actions">
          <a class="btn btn--primary" href="${d.android.href}">${d.android.button}</a>
          <a class="link link--underline" href="${d.android.releasesHref}">${d.android.releases}</a>
        </div>
      </div>
      <div class="dl__col reveal" style="--i:1">
        <h3 class="dl__title">${d.linux.title}</h3>
        <p class="dl__desc">${d.linux.desc}</p>
        <p class="dl__label">${d.linux.installLabel}</p>
        <div class="code">
          <code class="code__text" id="install-cmd">${d.linux.command}</code>
          <button class="copy" type="button" id="copy-install" data-copy="${d.linux.copy}" data-copied="${d.linux.copied}">${icon("copy", "icon icon--16 copy__copy")}${icon("check", "icon icon--16 copy__check")}<span class="copy__label">${d.linux.copy}</span></button>
        </div>
        <p class="dl__files">${files}
          <a class="link link--underline" href="${d.linux.releasesHref}">${d.linux.releases}</a>
        </p>
      </div>
    </div>
    <p class="dl__source reveal">${d.source.lead}
      <a class="link link--underline" href="${LINKS.android}">${d.source.android}</a>
      <a class="link link--underline" href="${LINKS.linux}">${d.source.linux}</a>
    </p>
  </div>
</section>`;
}

function renderSupport(c) {
  const s = c.faq;
  const items = s.items
    .map((it, i) => `<details class="faq__item"><summary class="faq__q">${it.q}</summary><p class="faq__a" data-faq="${i}"></p></details>`)
    .join("\n        ");
  const faqData = JSON.stringify(s.items.map((it) => it.a)).replace(/</g, "\\u003c");
  const staticItems = s.items
    .map((it) => `<div class="faq__staticitem"><p class="faq__staticq">${it.q}</p><p class="faq__a">${it.a}</p></div>`)
    .join("\n          ");
  return `
<section id="support" class="section theme-light support" aria-labelledby="support-title">
  <div class="container support__grid">
    <div class="support__aside">
      <h2 id="support-title" class="section-title reveal">${s.title}</h2>
      <div class="contact reveal" style="--i:1">
        <p class="contact__label">${s.contact.label}</p>
        <a class="contact__handle" href="${s.contact.href}" rel="noopener">${s.contact.handle}</a>
        <p class="contact__note">${s.contact.note}</p>
        <a class="link link--underline" href="${s.contact.githubHref}">${s.contact.githubLabel}</a>
      </div>
    </div>
    <div class="faq reveal" style="--i:1">
        ${items}
        <script type="application/json" id="faq-data">${faqData}</script>
    </div>
  </div>
  <noscript>
    <div class="container">
      <div class="faq faq--static">
          ${staticItems}
      </div>
    </div>
  </noscript>
</section>`;
}

function renderFooter(c, alt) {
  const f = c.footer;
  const links = f.links.map((l) => `<li><a class="site-footer__link" href="${l.href}" rel="noopener">${l.label}</a></li>`).join("");
  return `
<footer class="site-footer">
  <div class="container">
    <div class="site-footer__top">
      <p class="site-footer__mark" aria-hidden="true"><svg class="site-footer__mu"><use href="#i-mu"></use></svg>${c.wordmark === false ? "" : `<span>${c.brand}</span>`}</p>
      <div class="site-footer__nav">
        <ul class="site-footer__links">${links}</ul>
        <div class="site-footer__meta">
          <a class="link link--underline" href="${f.license.href}">${f.license.label}</a>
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
  const other = SITE[opts.altLang];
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
  const preloadFont =
    `<link rel="preload" href="/assets/fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`;

  return `<!doctype html>
<html lang="${c.lang}" dir="${c.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${c.meta.title}</title>
  <meta name="description" content="${c.meta.description}">
  <meta name="theme-color" content="#1ed760">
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
${renderWhy(c)}
${renderFiles(c)}
${renderOrganize(c)}
${renderLinux(c)}
${renderDownload(c)}
${renderSupport(c)}
  </main>
  ${renderFooter(c, alt)}
  <script src="${opts.base || "/"}scripts/site.js" defer></script>
</body>
</html>
`;
}
