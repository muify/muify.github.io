import { SITE, LINKS, TRACKS, STARTER_PLAYLISTS, LIKED_ORDER } from "../content/shared.mjs";

const icon = (name, cls = "icon") =>
  `<svg class="${cls}" width="24" height="24" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

const SPRITE = `
<svg class="sprite" aria-hidden="true" hidden>
  <symbol id="i-mu" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 7v12.2c0 2.2-1.2 3.4-2.9 3.4-1.2 0-2.1-.6-2.6-1.5"/><path d="M6.8 7v4.2c0 4.4 2.3 6.8 5.2 6.8s5.2-2.4 5.2-6.8V7"/></g></symbol>
  <symbol id="i-home" viewBox="0 0 24 24"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
  <symbol id="i-library" viewBox="0 0 24 24"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></symbol>
  <symbol id="i-chevron-left" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></symbol>
  <symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></symbol>
  <symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M7 4.6v14.8a.6.6 0 0 0 .92.5l11.6-7.4a.6.6 0 0 0 0-1L7.92 4.1A.6.6 0 0 0 7 4.6z"/></symbol>
  <symbol id="i-pause" viewBox="0 0 24 24"><rect x="6" y="4" width="4.4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="13.6" y="4" width="4.4" height="16" rx="1" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-prev" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M19 20 9 12l10-8z"/><rect x="4.4" y="4.4" width="2.2" height="15.2" rx="1" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-next" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M5 4l10 8-10 8z"/><rect x="17.4" y="4.4" width="2.2" height="15.2" rx="1" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-shuffle" viewBox="0 0 24 24"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></symbol>
  <symbol id="i-repeat" viewBox="0 0 24 24"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></symbol>
  <symbol id="i-repeat-1" viewBox="0 0 24 24"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/></symbol>
  <symbol id="i-heart" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
  <symbol id="i-volume" viewBox="0 0 24 24"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></symbol>
  <symbol id="i-volume-x" viewBox="0 0 24 24"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></symbol>
  <symbol id="i-queue" viewBox="0 0 24 24"><path d="M21 15V6"/><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/></symbol>
</svg>`;

/* Server-side starter payload for the web player. Only the bundled library is sent. */
function webPlayerData(c) {
  return JSON.stringify({
    lang: c.lang,
    dir: c.dir,
    ui: c.player.ui,
    likedName: c.player.ui.liked,
    tracks: TRACKS.map((t) => ({
      id: t.id,
      title: t.title,
      artist: t.artist,
      album: t.album,
      year: t.year,
      duration: t.duration,
      src: t.src,
      cover: t.cover,
      license: t.license,
      licenseUrl: t.licenseUrl,
      source: t.source,
    })),
    playlists: STARTER_PLAYLISTS,
    liked: LIKED_ORDER,
  }).replace(/</g, "\\u003c");
}

function coverMosaic(playlist, tracks) {
  if (playlist.id === "liked") {
    return `<span class="wp-cover wp-cover--liked" aria-hidden="true">${icon("heart", "icon icon--fill")}</span>`;
  }
  const covers = [...new Set(playlist.trackIds.map((id) => tracks.find((t) => t.id === id)?.cover).filter(Boolean))];
  if (covers.length === 1) {
    return `<span class="wp-cover"><img src="${covers[0]}" width="300" height="300" alt="" loading="lazy" decoding="async"></span>`;
  }
  const four = [0, 1, 2, 3].map((i) => covers[i % covers.length]);
  return `<span class="wp-cover wp-cover--mosaic" aria-hidden="true">${four
    .map((src) => `<img src="${src}" width="150" height="150" alt="" loading="lazy" decoding="async">`)
    .join("")}</span>`;
}

function renderHeader(c, alt) {
  const links = c.nav.links
    .map((l) => `<li><a class="nav__link" href="${l.href}">${l.label}</a></li>`)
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

function renderHero(c) {
  const h = c.hero;
  return `
<section class="hero theme-field" aria-labelledby="hero-title">
  <div class="container hero__band">
    <h1 id="hero-title" class="hero__title reveal">${h.title}</h1>
    <div class="hero__side reveal" style="--i:1">
      <p class="hero__lead">${h.lead}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="${h.primary.href}">${h.primary.label}</a>
        <a class="btn btn--ghost" href="${h.secondary.href}">${h.secondary.label}</a>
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

function renderTracksList(tracks) {
  return tracks
    .map((t, i) => {
      const liked = LIKED_ORDER.includes(t.id);
      return `
          <li class="wp-row" data-track="${t.id}">
            <button class="wp-row__main" type="button" data-play="${t.id}">
              <span class="wp-row__idx" aria-hidden="true"><span class="wp-row__index num">${i + 1}</span><span class="wp-row__eq"><i></i><i></i><i></i></span></span>
              <img class="wp-row__cover" src="${t.cover}" width="44" height="44" alt="">
              <span class="wp-row__title">${t.title}</span>
              <span class="wp-row__artist">${t.artist}</span>
              <span class="wp-row__album">${t.album}</span>
              <span class="wp-row__heart${liked ? " is-liked" : ""}" aria-hidden="true">${icon("heart", "icon icon--16 icon--fill")}</span>
              <span class="wp-row__dur num" aria-hidden="true">${fmtTime(t.duration)}</span>
            </button>
          </li>`;
    })
    .join("");
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function renderWebPlayer(c) {
  const p = c.player;
  const u = p.ui;
  const tracks = TRACKS;
  const first = tracks.find((t) => t.id === "sample-kai-engel-harbor") || tracks[0];
  const playlists = STARTER_PLAYLISTS;
  const quickIds = ["liked", "all", "sample-focus-flow", "sample-acoustic-mornings", "sample-late-night-drive", "sample-sunday-slowdown"];
  const quick = quickIds
    .map((id) => {
      const pl = id === "all" ? { id: "all", trackIds: tracks.map((t) => t.id) } : playlists.find((x) => x.id === id);
      const name = id === "liked" ? u.liked : id === "all" ? u.starter : pl.name;
      return `<button class="wp-tile" type="button" data-open-playlist="${pl.id}">
            ${coverMosaic(pl, tracks)}
            <span class="wp-tile__name">${name}</span>
          </button>`;
    })
    .join("\n          ");
  const sidePlaylists = playlists
    .map((pl) => {
      const name = pl.id === "liked" ? u.liked : pl.name;
      return `<li><button class="wp__sideitem" type="button" data-open-playlist="${pl.id}">
            ${coverMosaic(pl, tracks)}
            <span class="wp__sideitem__text"><span class="wp__sideitem__name">${name}</span></span>
          </button></li>`;
    })
    .join("\n            ");
  const liked = LIKED_ORDER.includes(first.id);
  const queueNext = tracks.filter((t) => t.id !== first.id).slice(0, 1);
  const queueRows = queueNext
    .map((t, i) => `<li class="wp-qitem" data-track="${t.id}"><button class="wp-qitem__btn" type="button" data-play="${t.id}"><span class="wp-qitem__n num" aria-hidden="true">${i + 1}</span><img src="${t.cover}" width="36" height="36" alt=""><span class="wp-qitem__meta"><span class="wp-qitem__title">${t.title}</span><span class="wp-qitem__artist">${t.artist}</span></span></button></li>`)
    .join("");

  return `
<section id="player" class="section theme-field webplayer-section" aria-labelledby="player-title">
  <div class="container">
    <div class="section-head section-head--split">
      <h2 id="player-title" class="section-title reveal">${p.title}</h2>
      <p class="lead reveal" style="--i:1">${p.lead}</p>
    </div>

    <div class="wp theme-app reveal" id="demo-player" role="region" aria-label="${u.region}">
      <noscript><p class="wp__noscript">${u.noscript}</p></noscript>
      <div class="wp__body">
        <aside class="wp__side" aria-label="${u.viewsLabel}">
          <a class="wp__brand" href="#top" aria-label="${c.brand}">
            <img src="/assets/brand/muify-icon.svg" width="28" height="28" alt="">
            ${c.wordmark === false ? "" : `<span>${c.brand}</span>`}
          </a>
          <nav class="wp__nav" aria-label="${u.viewsLabel}">
            <button class="wp__navbtn is-active" type="button" data-view="home" aria-current="page">${icon("home", "icon icon--20")}<span>${u.home}</span></button>
            <button class="wp__navbtn" type="button" data-view="search">${icon("search", "icon icon--20")}<span>${u.search}</span></button>
            <button class="wp__navbtn" type="button" data-view="library">${icon("library", "icon icon--20")}<span>${u.library}</span></button>
          </nav>
          <div class="wp__lib">
            <p class="wp__libhead">${u.playlistsLabel}</p>
            <ul class="wp__sidelist">
            ${sidePlaylists}
            </ul>
          </div>
        </aside>

        <div class="wp__main">
          <div class="wp__top">
            <div class="wp__hist">
              <button class="wp__round" type="button" id="wp-back" aria-label="${u.back}" disabled>${icon("chevron-left", "icon icon--20")}</button>
              <button class="wp__round" type="button" id="wp-forward" aria-label="${u.forward}" disabled>${icon("chevron-right", "icon icon--20")}</button>
            </div>
            <label class="wp__searchbox">
              ${icon("search", "icon icon--20")}
              <input id="wp-q" type="search" placeholder="${u.searchPlaceholder}" aria-label="${u.searchPlaceholder}" autocomplete="off" spellcheck="false">
            </label>
          </div>

          <div class="wp__scroll" id="wp-scroll">
            <section class="wp-view" data-view="home" aria-label="${u.home}">
              <div class="wp-home__head">
                <p class="wp-home__greet" id="wp-greet">${u.greetingAfternoon}</p>
                <p class="wp-home__sub">${u.greetingSub}</p>
              </div>
              <div class="wp-quick">
                ${quick}
              </div>
            </section>

            <section class="wp-view" data-view="search" aria-label="${u.search}" hidden>
              <p class="wp-view__title">${u.searchHeading}</p>
              <p class="wp-empty" id="wp-search-empty" hidden>${u.searchEmpty}</p>
              <ul class="wp-tracks" id="wp-search-results"></ul>
            </section>

            <section class="wp-view" data-view="library" aria-label="${u.library}" hidden>
              <p class="wp-view__title">${u.libraryHeading}</p>
              <div class="wp-cards" id="wp-library-cards"></div>
              <ul class="wp-tracks" id="wp-library-tracks">
                ${renderTracksList(tracks)}
              </ul>
            </section>

            <section class="wp-view" data-view="playlist" aria-label="${u.playlist}" hidden>
              <div class="wp-plhead">
                <span class="wp-plhead__art" id="wp-pl-art"></span>
                <div class="wp-plhead__meta">
                  <p class="wp-plhead__kind" id="wp-pl-kind">${u.playlist}</p>
                  <p class="wp-plhead__name" id="wp-pl-name"></p>
                  <p class="wp-plhead__desc" id="wp-pl-desc"></p>
                  <p class="wp-plhead__count" id="wp-pl-count"></p>
                  <button class="wp-plplay" type="button" id="wp-pl-play" aria-label="${u.play}">${icon("play", "icon icon--24 wp-plplay__play")}${icon("pause", "icon icon--24 wp-plplay__pause")}</button>
                </div>
              </div>
              <ul class="wp-tracks" id="wp-pl-tracks"></ul>
            </section>
          </div>
        </div>

        <aside class="wp__now" aria-label="${u.nowPlaying}">
          <div class="wp__nowhead">
            <p class="wp__nowlabel">${u.nowPlaying}</p>
            <button class="wp__icon wp__nowclose" type="button" id="wp-now-close" aria-label="${u.nowToggleHide}">${icon("chevron-right", "icon icon--20")}</button>
          </div>
          <div class="wp__nowbody">
            <img class="wp__nowcover" id="wp-now-cover" src="${first.cover}" width="300" height="300" alt="">
            <div class="wp__nowrow">
              <div class="wp__nowmeta">
                <p class="wp__nowtitle" id="wp-now-title">${first.title}</p>
                <p class="wp__nowartist" id="wp-now-artist">${first.artist}</p>
                <p class="wp__nowalbum" id="wp-now-album">${first.album}, ${first.year}</p>
              </div>
              <button class="wp__icon wp__nowlike${liked ? " is-active" : ""}" type="button" id="wp-now-like" aria-pressed="${liked}" aria-label="${liked ? u.unlike : u.like}">${icon("heart", "icon icon--20")}</button>
            </div>
            <div class="wp__nowtabs" role="tablist" aria-label="${u.nowPlaying}">
              <button class="wp__tab is-active" type="button" role="tab" id="wp-tab-queue" aria-selected="true" aria-controls="wp-panel-queue" data-tab="queue">${u.queueTab} <span class="wp__tabcount num" id="wp-queue-count">${queueNext.length}</span></button>
              <button class="wp__tab" type="button" role="tab" id="wp-tab-info" aria-selected="false" aria-controls="wp-panel-info" data-tab="info" tabindex="-1">${u.infoTab}</button>
            </div>
            <div class="wp__tabpanel" role="tabpanel" id="wp-panel-queue" aria-labelledby="wp-tab-queue">
              <p class="wp__minilabel">${u.nextUp}</p>
              <ul class="wp__queue" id="wp-queue">${queueRows}</ul>
            </div>
            <div class="wp__tabpanel" role="tabpanel" id="wp-panel-info" aria-labelledby="wp-tab-info" hidden>
              <p class="wp__infotext">${u.infoBody}</p>
              <p class="wp__infotext"><a class="wp__infolink" id="wp-info-source" href="${first.source}" rel="noopener">${u.infoSource}</a></p>
            </div>
          </div>
        </aside>
      </div>

      <div class="wp__bar">
        <div class="wp__barleft">
          <img class="wp__barcover" id="wp-bar-cover" src="${first.cover}" width="56" height="56" alt="">
          <div class="wp__barmeta">
            <span class="wp__bartitle" id="wp-bar-title">${first.title}</span>
            <span class="wp__barartist" id="wp-bar-artist">${first.artist}</span>
          </div>
          <button class="wp__icon wp__barlike${liked ? " is-active" : ""}" type="button" id="wp-bar-like" aria-pressed="${liked}" aria-label="${liked ? u.unlike : u.like}">${icon("heart", "icon icon--20")}</button>
        </div>
        <div class="wp__barcenter">
          <div class="wp__controls">
            <button class="wp-ctl" type="button" id="wp-shuffle" aria-pressed="false" aria-label="${u.shuffle}">${icon("shuffle", "icon icon--20")}</button>
            <button class="wp-ctl" type="button" id="wp-prev" aria-label="${u.prev}">${icon("prev", "icon icon--24")}</button>
            <button class="wp-play" type="button" id="wp-play" aria-label="${u.play}">${icon("play", "icon icon--24 wp-play__play")}${icon("pause", "icon icon--24 wp-play__pause")}</button>
            <button class="wp-ctl" type="button" id="wp-next" aria-label="${u.next}">${icon("next", "icon icon--24")}</button>
            <button class="wp-ctl" type="button" id="wp-repeat" aria-pressed="false" aria-label="${u.repeatOff}">${icon("repeat", "icon icon--20 wp-ctl__repeat")}${icon("repeat-1", "icon icon--20 wp-ctl__repeat1")}</button>
          </div>
          <div class="wp__seekrow">
            <span class="wp__time num" id="wp-cur">0:00</span>
            <input class="wp-range" id="wp-seek" type="range" min="0" max="1000" value="0" step="1" aria-label="${u.seek}">
            <span class="wp__time num" id="wp-dur">${fmtTime(first.duration)}</span>
          </div>
        </div>
        <div class="wp__barright">
          <button class="wp__icon wp__queuetoggle is-active" type="button" id="wp-now-toggle" aria-pressed="true" aria-label="${u.nowToggleHide}">${icon("queue", "icon icon--20")}</button>
          <div class="wp__vol">
            <button class="wp__icon" type="button" id="wp-mute" aria-label="${u.mute}">${icon("volume", "icon icon--20 wp__vol-on")}${icon("volume-x", "icon icon--20 wp__vol-off")}</button>
            <input class="wp-range wp-range--vol" id="wp-volume" type="range" min="0" max="100" value="100" step="1" aria-label="${u.volume}">
          </div>
        </div>
      </div>

      <audio id="wp-audio" preload="none"></audio>
      <p class="visually-hidden" id="wp-status" role="status" aria-live="polite"></p>
      <script type="application/json" id="wp-data">${webPlayerData(c)}</script>
    </div>

    <p class="wp-note reveal">${p.note}</p>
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

function renderCloud(c) {
  const cl = c.cloud;
  const plans = cl.plans
    .map(
      (p) => `<div class="cloud-plan${p.featured ? " cloud-plan--member" : ""}">
        <h3 class="cloud-plan__name">${p.name}</h3>
        <p class="cloud-plan__note">${p.note}</p>
        <ul class="cloud-plan__list">${p.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>`
    )
    .join("\n      ");
  const pricing = cl.pricing
    ? `<div class="cloud-pricing reveal" aria-labelledby="cloud-pricing-title">
    <div class="cloud-pricing__head">
      <h3 id="cloud-pricing-title" class="cloud-pricing__title">${cl.pricing.title}</h3>
      <p class="cloud-pricing__note">${cl.pricing.note}</p>
    </div>
    <div class="cloud-pricing__options">
      ${cl.pricing.options
        .map(
          (o) => `<div class="cloud-pricing__opt">
        <p class="cloud-pricing__name">${o.name}</p>
        <p class="cloud-pricing__price"><strong>${o.price}</strong> <span>${o.unit}</span></p>
        ${o.hint ? `<p class="cloud-pricing__hint">${o.hint}</p>` : ""}
      </div>`
        )
        .join("\n      ")}
    </div>
    <a class="btn btn--primary cloud-pricing__cta" href="${LINKS.telegram}">${cl.pricing.cta}</a>
  </div>`
    : "";
  return `
<section id="cloud" class="section cloud" aria-labelledby="cloud-title">
  <div class="container cloud__grid">
    <div class="cloud__copy">
      <h2 id="cloud-title" class="section-title reveal">${cl.title}</h2>
      <p class="lead reveal" style="--i:1">${cl.lead}</p>
      <div class="cloud__actions reveal" style="--i:2">
        <a class="btn btn--primary" href="/account/">${cl.cta}</a>
        <a class="btn btn--ghost" href="${LINKS.telegram}">${cl.memberCta}</a>
      </div>
    </div>
    <div class="cloud__plans reveal" style="--i:2">
      ${plans}
    </div>
  </div>
  <div class="container">
    ${pricing}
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
    c.lang === "fa"
      ? `<link rel="preload" href="/assets/fonts/vazirmatn-arabic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`
      : `<link rel="preload" href="/assets/fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`;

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
  ${renderHeader(c, alt)}
  <main id="main">
${renderHero(c)}
${renderWhy(c)}
${renderFiles(c)}
${renderOrganize(c)}
${renderWebPlayer(c)}
${renderLinux(c)}
${renderDownload(c)}
${c.cloud ? renderCloud(c) : ""}
${renderSupport(c)}
  </main>
  ${renderFooter(c, alt)}
  <script src="${opts.base || "/"}scripts/site.js" defer></script>
</body>
</html>
`;
}
