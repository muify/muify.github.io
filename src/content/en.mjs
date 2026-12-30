import { LINKS, RELEASE } from "./shared.mjs";

export default {
  lang: "en",
  dir: "ltr",
  brand: "Muify",
  otherLang: { label: "فارسی", lang: "fa" },
  meta: {
    title: "Muify: open-source music player for Android and Linux",
    description:
      "Muify is a local-first, open-source music player for Android and Linux. Keep your files, build playlists and play offline, with no account, no ads and no VPN.",
  },
  nav: {
    ariaLabel: "Main",
    skip: "Skip to content",
    home: "Muify home",
    menu: "Menu",
    closeMenu: "Close menu",
    links: [
      { href: "#files", label: "Own files" },
      { href: "#organize", label: "Organize" },
      { href: "#player", label: "Player" },
      { href: "#download", label: "Download" },
      { href: "#support", label: "Support" },
    ],
  },
  hero: {
    title: "Your music, yours.",
    lead: "Open-source player for Android and Linux. No account, no ads, no VPN.",
    primary: { href: "#download", label: "Download Muify" },
    secondary: { href: "#player", label: "Try the player" },
    altDesktop:
      "Muify for Linux on its Home screen, with the library sidebar, playlist tiles and the Now Playing panel",
    altPhone: "Muify for Android on the Now Playing screen, playing Harbor by Kai Engel",
  },
  why: {
    title: ["No VPN.", "No account.", "No ads."],
    body: "Muify is free, open source and MIT licensed, today and in every release. Every feature runs on your device, and every line of code is on GitHub.",
    link: { href: LINKS.github, label: "Read the source on GitHub" },
    glyphLabel: "Muify note",
  },
  files: {
    title: "Your music stays on your device.",
    lead: "Muify plays audio you own or legally download, stored privately on your phone.",
    items: [
      {
        term: "Local folders",
        desc: "Sync a folder once; new files join on the next scan.",
      },
      {
        term: "Your Telegram bot",
        desc: "Send audio to your bot; Muify files it into a playlist.",
      },
      {
        term: "Internet Archive",
        desc: "Search Creative Commons and public-domain music; each track keeps its licence.",
      },
      {
        term: "Spotify export",
        desc: "Bring playlists and liked songs over from your export, metadata only.",
      },
    ],
    alt: "Muify's Music sources screen, with metadata enrichment, Internet Archive and the torrent option off by default",
  },
  organize: {
    title: "Organize it your way.",
    lead: "Playlists, pinned favourites and search that forgives a typo.",
    tiles: [
      {
        kind: "text",
        title: "Playlists that stay put",
        body: "Liked Songs, editable playlists and pinned favourites at the top of your library.",
      },
      {
        kind: "text",
        title: "Search everything",
        body: "Songs, albums, artists and playlists, with exact and typo-tolerant matching.",
      },
    ],
    altLibrary: "Your Library in Muify for Android, showing pinned playlists",
    altHome: "Muify for Android home screen with playlist tiles such as Liked Songs and Open Road",
  },
  linux: {
    title: "The same library, on your desktop.",
    lead: "Muify for Linux adds a four-zone desktop layout, equalizer presets, speed control and a sleep timer.",
    alt: "Muify for Linux on the Your Library screen, with the sidebar, playlist grid and Now Playing panel",
    facts: [
      {
        term: "Lossless playback",
        desc: "FLAC and PCM decode at their native sample rate and bit depth.",
      },
      { term: "Formats", desc: "MP3, FLAC, M4A, OGG, Opus, WAV and WebM." },
    ],
  },
  download: {
    title: "Download Muify",
    lead: `Android and Linux builds, version ${RELEASE.version}. Install the APK directly, no store account.`,
    android: {
      title: "Android",
      desc: "Android 8.0 or newer. Universal APK, 90&nbsp;MB.",
      button: "Download Muify",
      releases: "All Android releases",
      href: RELEASE.androidApkGithub,
      releasesHref: LINKS.androidReleases,
    },
    linux: {
      title: "Linux",
      desc: "AppImage or .deb for x86_64, version 1.3.4.",
      directLabel: "Direct downloads:",
      files: [
        { label: "AppImage", href: RELEASE.linuxAppImage },
        { label: ".deb", href: RELEASE.linuxDeb },
      ],
      installLabel: "One command",
      copy: "Copy command",
      copied: "Copied",
      command: RELEASE.linuxInstallGithub,
      appImageHref: RELEASE.linuxAppImage,
      debHref: RELEASE.linuxDeb,
      releases: "All Linux releases",
      releasesHref: LINKS.linuxReleases,
    },
    source: {
      lead: "MIT source.",
      android: "Android on GitHub",
      linux: "Linux on GitHub",
    },
  },
  faq: {
    title: "Questions, answered.",
    items: [
      {
        q: "Is it free?",
        a: "Yes. The app is open source under the MIT license, with no account and no ads.",
      },
      {
        q: "Do I need a VPN?",
        a: "No. Install the APK directly and use Muify offline; nothing here needs a VPN.",
      },
      {
        q: "Where is my library?",
        a: "On your device, in app-private storage that Android cloud backup leaves alone.",
      },
      {
        q: "How do I get help?",
        a: `Message <a href="${LINKS.telegram}">@muifysupport</a> on Telegram, or open an issue on GitHub.`,
      },
    ],
    contact: {
      label: "Telegram support",
      handle: "@muifysupport",
      href: LINKS.telegram,
      note: "A real person replies.",
      githubLabel: "Issues on GitHub",
      githubHref: LINKS.androidIssues,
    },
  },
  footer: {
    tagline: "Open source, offline and yours to keep.",
    license: { label: "MIT license", href: LINKS.androidLicense },
    links: [
      { href: LINKS.github, label: "GitHub" },
      { href: LINKS.android, label: "Android" },
      { href: LINKS.linux, label: "Linux" },
      { href: LINKS.telegram, label: "Telegram" },
      { href: LINKS.androidPrivacy, label: "Privacy" },
    ],
    credits:
      `Demo music: <a href="${LINKS.archiveKai}">Kai Engel, The Run</a> (CC BY 3.0) and <a href="${LINKS.archiveJason}">Jason Shaw, Audionautix: Acoustic</a> (CC BY 3.0 US), ` +
      "bundled with Muify’s starter library. Type: " +
      `<a href="${LINKS.figtreeLicense}">Figtree</a> and <a href="${LINKS.vazirmatnLicense}">Vazirmatn</a> (SIL OFL).`,
  },
};
