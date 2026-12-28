(() => {
  // --- wcswidth: vendored from @topcli/wcwidth v1.0.1 (MIT) ---
  // Original: Jun Woong's wcwidth.js, a JS port of Markus Kuhn's wcwidth().
  // Fixed: string iteration uses codePointAt() for correct astral-plane handling.
  const _combining = [
    [0x0300, 0x036F], [0x0483, 0x0486], [0x0488, 0x0489],
    [0x0591, 0x05BD], [0x05BF, 0x05BF], [0x05C1, 0x05C2],
    [0x05C4, 0x05C5], [0x05C7, 0x05C7], [0x0600, 0x0603],
    [0x0610, 0x0615], [0x064B, 0x065E], [0x0670, 0x0670],
    [0x06D6, 0x06E4], [0x06E7, 0x06E8], [0x06EA, 0x06ED],
    [0x070F, 0x070F], [0x0711, 0x0711], [0x0730, 0x074A],
    [0x07A6, 0x07B0], [0x07EB, 0x07F3], [0x0901, 0x0902],
    [0x093C, 0x093C], [0x0941, 0x0948], [0x094D, 0x094D],
    [0x0951, 0x0954], [0x0962, 0x0963], [0x0981, 0x0981],
    [0x09BC, 0x09BC], [0x09C1, 0x09C4], [0x09CD, 0x09CD],
    [0x09E2, 0x09E3], [0x0A01, 0x0A02], [0x0A3C, 0x0A3C],
    [0x0A41, 0x0A42], [0x0A47, 0x0A48], [0x0A4B, 0x0A4D],
    [0x0A70, 0x0A71], [0x0A81, 0x0A82], [0x0ABC, 0x0ABC],
    [0x0AC1, 0x0AC5], [0x0AC7, 0x0AC8], [0x0ACD, 0x0ACD],
    [0x0AE2, 0x0AE3], [0x0B01, 0x0B01], [0x0B3C, 0x0B3C],
    [0x0B3F, 0x0B3F], [0x0B41, 0x0B43], [0x0B4D, 0x0B4D],
    [0x0B56, 0x0B56], [0x0B82, 0x0B82], [0x0BC0, 0x0BC0],
    [0x0BCD, 0x0BCD], [0x0C3E, 0x0C40], [0x0C46, 0x0C48],
    [0x0C4A, 0x0C4D], [0x0C55, 0x0C56], [0x0CBC, 0x0CBC],
    [0x0CBF, 0x0CBF], [0x0CC6, 0x0CC6], [0x0CCC, 0x0CCD],
    [0x0CE2, 0x0CE3], [0x0D41, 0x0D43], [0x0D4D, 0x0D4D],
    [0x0DCA, 0x0DCA], [0x0DD2, 0x0DD4], [0x0DD6, 0x0DD6],
    [0x0E31, 0x0E31], [0x0E34, 0x0E3A], [0x0E47, 0x0E4E],
    [0x0EB1, 0x0EB1], [0x0EB4, 0x0EB9], [0x0EBB, 0x0EBC],
    [0x0EC8, 0x0ECD], [0x0F18, 0x0F19], [0x0F35, 0x0F35],
    [0x0F37, 0x0F37], [0x0F39, 0x0F39], [0x0F71, 0x0F7E],
    [0x0F80, 0x0F84], [0x0F86, 0x0F87], [0x0F90, 0x0F97],
    [0x0F99, 0x0FBC], [0x0FC6, 0x0FC6], [0x102D, 0x1030],
    [0x1032, 0x1032], [0x1036, 0x1037], [0x1039, 0x1039],
    [0x1058, 0x1059], [0x1160, 0x11FF], [0x135F, 0x135F],
    [0x1712, 0x1714], [0x1732, 0x1734], [0x1752, 0x1753],
    [0x1772, 0x1773], [0x17B4, 0x17B5], [0x17B7, 0x17BD],
    [0x17C6, 0x17C6], [0x17C9, 0x17D3], [0x17DD, 0x17DD],
    [0x180B, 0x180D], [0x18A9, 0x18A9], [0x1920, 0x1922],
    [0x1927, 0x1928], [0x1932, 0x1932], [0x1939, 0x193B],
    [0x1A17, 0x1A18], [0x1B00, 0x1B03], [0x1B34, 0x1B34],
    [0x1B36, 0x1B3A], [0x1B3C, 0x1B3C], [0x1B42, 0x1B42],
    [0x1B6B, 0x1B73], [0x1DC0, 0x1DCA], [0x1DFE, 0x1DFF],
    [0x200B, 0x200F], [0x202A, 0x202E], [0x2060, 0x2063],
    [0x206A, 0x206F], [0x20D0, 0x20EF], [0x302A, 0x302F],
    [0x3099, 0x309A], [0xA806, 0xA806], [0xA80B, 0xA80B],
    [0xA825, 0xA826], [0xFB1E, 0xFB1E], [0xFE00, 0xFE0F],
    [0xFE20, 0xFE23], [0xFEFF, 0xFEFF], [0xFFF9, 0xFFFB],
    [0x10A01, 0x10A03], [0x10A05, 0x10A06], [0x10A0C, 0x10A0F],
    [0x10A38, 0x10A3A], [0x10A3F, 0x10A3F], [0x1D167, 0x1D169],
    [0x1D173, 0x1D182], [0x1D185, 0x1D18B], [0x1D1AA, 0x1D1AD],
    [0x1D242, 0x1D244], [0xE0001, 0xE0001], [0xE0020, 0xE007F],
    [0xE0100, 0xE01EF],
  ];

  function _bisearch(ucs) {
    let min = 0;
    let max = _combining.length - 1;
    if (ucs < _combining[0][0] || ucs > _combining[max][1]) {
      return false;
    }
    while (max >= min) {
      const mid = (min + max) >> 1;
      if (ucs > _combining[mid][1]) {
        min = mid + 1;
      } else if (ucs < _combining[mid][0]) {
        max = mid - 1;
      } else {
        return true;
      }
    }
    return false;
  }

  function _wcwidth(ucs) {
    if (ucs === 0) return 0;
    if (ucs < 32 || (ucs >= 0x7f && ucs < 0xa0)) return 0;
    if (_bisearch(ucs)) return 0;
    return 1 +
      (ucs >= 0x1100 &&
        (ucs <= 0x115f ||
          ucs === 0x2329 || ucs === 0x232a ||
          (ucs >= 0x2e80 && ucs <= 0xa4cf && ucs !== 0x303f) ||
          (ucs >= 0xac00 && ucs <= 0xd7a3) ||
          (ucs >= 0xf900 && ucs <= 0xfaff) ||
          (ucs >= 0xfe10 && ucs <= 0xfe19) ||
          (ucs >= 0xfe30 && ucs <= 0xfe6f) ||
          (ucs >= 0xff00 && ucs <= 0xff60) ||
          (ucs >= 0xffe0 && ucs <= 0xffe6) ||
          (ucs >= 0x20000 && ucs <= 0x2fffd) ||
          (ucs >= 0x30000 && ucs <= 0x3fffd)));
  }

  function wcswidth(str) {
    let width = 0;
    for (const ch of str) {
      width += _wcwidth(ch.codePointAt(0));
    }
    return width;
  }
  // --- end wcswidth ---

  const appEl = document.getElementById("app");
  if (!appEl) {
    return;
  }

  const SCRIPT_SUFFIX = "/assets/js/terminal-app.js";

  const projects = {
    verily: {
      name: "verily",
      routePath: "/projects/verily",
      padCatOutput: true,
      verificationPill: true,
      linkBar: [
        { label: "Project Page", url: "https://github.com/bkazemi/verily", external: true },
      ],
      description:
        "Verily lets a site's users prove they own an account somewhere else, like a GitHub account, a domain, or an OpenPGP key, and shows the link as a badge anyone can check. Neither side can make the link alone.\n\n" +
        "On the site's side, the linked thing can be one of its user accounts, one of its pages, or the whole site. The other side can only be proved by whoever holds it: they sign in to the service, post a proof somewhere only they can write, or sign a challenge with the key. Verily records a link only when the site's sign-in covers its side and the other side has just been proved, in the same session.\n\n" +
        "The pill above is live. It shows the other end of the link and whether it's still verified, and if you open it you'll see both ends and how and when each one was verified. This site has no other users, so its end of the link is shirkadeh.org itself.\n\n" +
        "Links start out unlisted. Making one public later takes a fresh proof from the other side, and whoever holds that side can remove the link from its evidence page at any time without asking the site.",
    },
    earworm: {
      name: "earworm",
      routePath: "/projects/earworm",
      padCatOutput: true,
      earwormPlayer: true,
      linkBar: [
        { label: "Project Page", url: "https://github.com/bkazemi/earworm", external: true },
      ],
      description:
        "earworm lets you share your favorite parts of songs. You pick where each moment starts and ends, then embed the player on your website or share a link to the collection.\n\n" +
        "The player above is live. Press play to hear the moments I picked.",
    },
    kabobagool: {
      name: "kabobagool",
      routePath: "/projects/kabobagool",
      padCatOutput: true,
      description: "An arbitrage bot for the Polymarket and Kalshi prediction markets. It trades price gaps within a single market or between the two exchanges, and can run across many markets at once.",
      linkBar: [
        { label: "Project Page", url: "https://github.com/bkazemi/kabobagool", external: true },
      ],
    },
    bkgammon: {
      name: "bkgammon",
      routePath: "/projects/bkgammon",
      padCatOutput: true,
      pointFrame: true,
      description: "A work-in-progress backgammon game.",
      linkBar: [
        { label: "Project Page", url: "https://github.com/bkazemi/bkgammon", external: true },
      ],
    },
    fodder: {
      name: "fodder",
      routePath: "/projects/fodder",
      padCatOutput: true,
      description: "A small Go program that uses OCR to pick out usernames in video game streams. Written while learning Go, and still unfinished.",
      linkBar: [
        { label: "Project Page", url: "https://github.com/bkazemi/fodder", external: true },
      ],
    },
    trop: {
      name: "trop",
      routePath: "/projects/trop",
      padCatOutput: true,
      separator: "────────────────────────────────────────────",
      headerLinks: [
        { label: "Project Page", url: "https://github.com/bkazemi/trop", external: true },
        {
          label: "Download",
          url: "https://github.com/bkazemi/trop/releases/latest",
          external: true,
        },
        { label: "Contact", url: "mailto:bkazemi@users.sf.net", external: false },
        { label: "View Manpage", url: "https://github.com/bkazemi/trop/blob/master/trop.1", external: true },
      ],
      description:
        "trop is a shell script that makes transmission-remote easier to use.\n\n" +
        "It can show information for just the seeding torrents, or for torrents on a given set of tracker URLs. It cleans up transmission-remote's output and automates common tasks, and works the same from the command line or inside scripts.\n\n" +
        "The code is as POSIX compliant as possible.",
    },
    gopoker: {
      name: "gopoker",
      routePath: "/projects/gopoker",
      padCatOutput: true,
      padAfterAscii: true,
      chipColumns: [9, 25],
      chipColumnsMobile: [4, 11],
      asciiArt:
        "                                             ▕██▋\n" +
        "                                             ▕██▋\n" +
        " ▃▅▆▆▆▆▅▖    ▃▅▆▆▝▆▅▃▁   ▕▆▇▇▇▇▆▄   ▗▆▇▇▇▆▅  ▕██▋ ▁▆▆▆▘ ▗▅▇▇▇▆▅▁   ▃▅▅▆▇▇▇\n" +
        "▟██▀▀▜██▍  ▄▀▜██████▛▔▅  ▕██▛▀▀██▙ ▗██▛▀▀██▉ ▕██▋▗██▛▘ ▕██▛▀▀██▉  ▕██▛▀▀▀▀\n" +
        "██▉  ▐██▍ ▟█▆██████████▙ ▕██▌  ▜██ ▐██▎  ▜██▏▕█████▛   ▐██▙▅▅▟██▏ ▕██▋\n" +
        "███  ▐██▍▕▛▜██████████▛▀▍▕██▌  ███ ▐██▎  ▟██▏▕██▛███▖  ▕██▛▀▀▀▀▀▏ ▕██▋\n" +
        "▝███▆▇██▍ ▆████████████▆▎▕██▙▄▅██▋ ▝███▄▅██▛ ▕██▋ ▜██▖  ▜██▅▄▄▄▖  ▕██▋\n" +
        "  ▀▀▀▜██▍ ▝█▀████████▛█▛ ▕████▛▀▘   ▔▀▀█▛▀▀  ▕▀▀▘  ▀▀▀▎  ▀▀▜██▀▘  ▕▀▀▘\n" +
        " ▂▂▃▅██▛   ▝▆████▜██▙▅▔  ▕██▌\n" +
        "▕████▀▀      ▔▀▀▀▝▀▀▔    ▕██▌",
      asciiArtMobile:
        "                   ▕█\n" +
        "▅▇▇▋ ▄▇▇▆▂ ▇▛▇▖▗▇▇▆▕█▗▇▘▅▇▇▖▕▆▇▀\n" +
        "█▎▐▋▐█████▍█▍▐▊▐▌▕█▕██▌ █▇▇▊▕█▏\n" +
        "▝▜█▋▐█████▌█▇█▘▝█▇▛▕█▝█▖▀▇▆▎▕█▏\n" +
        "▗▆█▘ ▝▜▜▛▘ █▍",
      description: "A poker game written in Go.",
      linkBar: [
        { label: "Project Page", url: "https://github.com/bkazemi/gopoker", external: true },
        { label: "Try It Out", url: "https://poker.shirkadeh.org", external: true },
      ],
    },
    shakar: {
      name: "shakar",
      routePath: "/projects/shakar",
      padCatOutput: true,
      padBeforeLinkBar: true,
      description:
        "A subjectful scripting language.\n\n" +
        "Shakar is a general-purpose scripting language, still in progress. It cuts boilerplate like repeated variable names, defensive null checks, and long read-transform-write cycles. The main idea is subjectful flow: the language keeps track of the value you're working on, so you don't have to keep naming it. Chains, guards, fan-outs, and apply-assign all use the same implicit-subject model, so code stays short and the control flow stays visible.\n\n" +
        "The design notes are the reference for the language. They cover the grammar, the implicit-subject rules for ., and the rest of the semantics in detail.",
      linkBar: [
        { label: "Playground", url: "/shakar", external: false },
        {
          label: "Design Notes",
          url: "https://github.com/bkazemi/shakar/blob/master/docs/shakar-design-notes.md",
          external: true,
        },
        {
          label: "Grammar",
          url: "https://github.com/bkazemi/shakar/blob/master/grammar.ebnf",
          external: true,
        },
        { label: "Try It Here", command: "shakar" },
      ],
    },
  };

  const guiApps = {
    shakar: {
      title: "shakar playground",
      src: "https://shakar.shirkadeh.org",
    },
    gopoker: {
      title: "gopoker",
      src: "https://poker.shirkadeh.org",
    },
  };

  const aboutText =
    "Hi, I'm a programmer. This site hosts my personal projects.";

  const LAST_LOGIN_KEY = "bkazemi_terminal_last_login_ms";
  const host = window.location.hostname || "localhost";
  const hostSegment = host.split(".")[0] || "localhost";
  const titleDomain = host.toLowerCase();

  const state = {
    cwd: "/",
  };

  const MAX_HISTORY_ENTRIES = 200;
  const STARTUP_READY_TIMEOUT_MS = 5000;
  const FONT_READY_TIMEOUT_MS = 5000;
  const STARTUP_POLL_INTERVAL_MS = 25;
  const SHAKAR_LEX_PROBE_TIMEOUT_MS = 1000;
  let latestRenderToken = 0;
  let bootIntroEnd = null;
  const backgammonDemoCleanups = new Set();
  let isAnimating = false;
  let isSyntheticSubmit = false;
  const commandHistory = [];
  let historyCursor = -1;
  let historyDraft = "";
  let lastTabInput = null;
  let bootAnimationReadyPromise = null;
  let hasBootAnimationReadiness = false;
  const shakar = {
    active: false,
    ready: false,
    pending: false,
    worker: null,
    debugPyTrace: false,
    continuation: false,
    lines: [],
    nextIndent: "",
    history: [],
    historyCursor: -1,
    historyDraft: "",
    liveHighlightId: 0,
    rowHighlightId: 0,
    rowHighlightTargets: new Map(),
    lexProbeId: 0,
    lexProbeTargets: new Map(),
    submitting: false,
    spinnerTimer: null,
    spinnerEl: null,
  };

  appEl.innerHTML = [
    '<main id="screen" class="screen" aria-label="Interactive terminal">',
    '  <section id="output" class="output" aria-live="polite"></section>',
    '  <form id="terminal-form" class="input-wrap" autocomplete="off">',
    '    <div class="input-row">',
    '      <span class="input-prompt" id="active-prompt"></span>',
    '      <pre id="terminal-input-highlight" class="cmd-input-highlight" aria-hidden="true"></pre>',
    '      <textarea id="terminal-input" class="cmd-input" rows="1" wrap="soft" spellcheck="false" autofocus aria-label="Terminal command"></textarea>',
    "    </div>",
    "  </form>",
    "</main>",
    '<div id="gui-layer" class="gui-layer hidden">',
    '  <div class="gui-window">',
    '    <div class="gui-titlebar">',
    '      <span class="gui-titlebar-text" id="gui-titlebar-text"></span>',
    '      <button class="gui-close-btn" id="gui-close-btn">[X]</button>',
    "    </div>",
    '    <iframe class="gui-content" id="gui-content"></iframe>',
    "  </div>",
    "</div>",
  ].join("");

  const screenEl = document.getElementById("screen");
  const outputEl = document.getElementById("output");
  const formEl = document.getElementById("terminal-form");
  const inputEl = document.getElementById("terminal-input");
  const inputHighlightEl = document.getElementById("terminal-input-highlight");
  const promptEl = document.getElementById("active-prompt");
  const guiLayerEl = document.getElementById("gui-layer");
  const guiTitleTextEl = document.getElementById("gui-titlebar-text");
  const guiCloseBtn = document.getElementById("gui-close-btn");
  const guiContentEl = document.getElementById("gui-content");
  let outputWidthProbeEl = null;

  function normalizePathname(pathname) {
    if (!pathname || pathname === "/") {
      return "/";
    }

    return pathname.replace(/\/+$/, "") || "/";
  }

  function normalizeBasePath(pathname) {
    const normalized = normalizePathname(pathname);
    return normalized === "/" ? "" : normalized;
  }

  function detectBasePath() {
    const scriptEl =
      document.currentScript ||
      Array.from(document.scripts).find((script) => script.src && script.src.includes(SCRIPT_SUFFIX));

    if (!scriptEl || !scriptEl.src) {
      return "";
    }

    try {
      const srcPath = normalizePathname(new URL(scriptEl.src, window.location.href).pathname);
      if (!srcPath.endsWith(SCRIPT_SUFFIX)) {
        return "";
      }

      const prefix = srcPath.slice(0, -SCRIPT_SUFFIX.length);
      return normalizeBasePath(prefix);
    } catch {
      return "";
    }
  }

  const appBasePath = detectBasePath();

  function toAppPath(routePath) {
    const normalizedRoute = normalizePathname(routePath);
    if (normalizedRoute === "/") {
      return appBasePath ? `${appBasePath}/` : "/";
    }

    return `${appBasePath}${normalizedRoute}`;
  }

  function stripBasePath(pathname) {
    const normalized = normalizePathname(pathname);
    if (!appBasePath) {
      return normalized;
    }

    if (normalized === appBasePath) {
      return "/";
    }

    if (normalized.startsWith(`${appBasePath}/`)) {
      const stripped = normalized.slice(appBasePath.length);
      return stripped || "/";
    }

    return normalized;
  }

  function inferProjectRoute(pathname) {
    const match = pathname.match(/\/projects\/([^/]+?)(?:\/index\.html)?$/);
    if (match) {
      return `/projects/${match[1]}`;
    }

    return null;
  }

  function inferRoutePath(pathname) {
    const normalized = normalizePathname(stripBasePath(pathname));

    if (
      normalized === "/" ||
      normalized === "/projects" ||
      normalized === "/about"
    ) {
      return normalized;
    }

    if (normalized === "/index.html") {
      return "/";
    }

    if (normalized === "/projects/index.html") {
      return "/projects";
    }

    if (normalized === "/about/index.html") {
      return "/about";
    }

    const projectRoute = inferProjectRoute(normalized);
    if (projectRoute) {
      return projectRoute;
    }

    if (normalized.endsWith("/projects/index.html") || normalized.endsWith("/projects")) {
      return "/projects";
    }

    if (normalized.endsWith("/about/index.html") || normalized.endsWith("/about")) {
      return "/about";
    }

    if (normalized.endsWith("/index.html")) {
      return "/";
    }

    return normalized;
  }

  function hasOwnEntry(map, key) {
    return Object.prototype.hasOwnProperty.call(map, key);
  }

  function titleForRoutePath(routePath) {
    let label = "404";

    if (routePath === "/") {
      label = "home";
    } else if (routePath === "/projects") {
      label = "projects";
    } else if (routePath === "/about") {
      label = "about";
    } else {
      const projectMatch = routePath.match(/^\/projects\/([^/]+)$/);
      if (projectMatch) {
        const slug = projectMatch[1];
        if (hasOwnEntry(projects, slug)) {
          label = projects[slug].name;
        }
      }

      const guiMatch = routePath.match(/^\/x\/([^/]+)$/);
      if (guiMatch) {
        const appKey = guiMatch[1];
        if (hasOwnEntry(guiApps, appKey)) {
          label = guiApps[appKey].title;
        }
      }
    }

    return `${label.toLowerCase()} - ${titleDomain}`;
  }

  function syncDocumentTitle(routePath) {
    document.title = titleForRoutePath(routePath);
  }

  function routePathToState(pathname, { includeGuiRoutes = true } = {}) {
    const routePath = inferRoutePath(pathname);
    if (routePath === "/") {
      return { routePath, cwd: "/" };
    }

    if (routePath === "/projects") {
      return { routePath, cwd: "/projects" };
    }

    if (routePath === "/about") {
      return { routePath, cwd: "/", rootFile: "about" };
    }

    const projectMatch = routePath.match(/^\/projects\/([^/]+)$/);
    if (projectMatch) {
      const slug = projectMatch[1];
      if (hasOwnEntry(projects, slug)) {
        return {
          routePath,
          cwd: "/projects",
          projectSlug: slug,
        };
      }
    }

    if (includeGuiRoutes) {
      const guiMatch = routePath.match(/^\/x\/([^/]+)$/);
      if (guiMatch && hasOwnEntry(guiApps, guiMatch[1])) {
        return { routePath, cwd: "/", guiApp: guiMatch[1] };
      }
    }

    return null;
  }

  function cwdToRoutePath(cwd) {
    return cwd === "/projects" ? "/projects" : "/";
  }

  function syncPromptWidth() {
    const promptWidth = promptEl.getBoundingClientRect().width;
    screenEl.style.setProperty("--prompt-width", `${promptWidth}px`);
  }

  function promptText() {
    if (shakar.active) {
      return shakar.continuation ? "... " : ">>> ";
    }

    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const displayHost = mobile ? hostSegment[0] : hostSegment;
    return `bkazemi@${displayHost}:${state.cwd}$`;
  }

  function normalizeCdArg(arg) {
    if (!arg) {
      return "";
    }

    if (arg === "/") {
      return "/";
    }

    return arg.replace(/\/+$/, "");
  }

  function renderPrompt(element) {
    const text = promptText();
    element.textContent = text;
    if (shakar.active || state.cwd === "/") {
      return;
    }

    element.textContent = text.slice(0, -(state.cwd.length + 1));
    let path = "";
    for (const part of state.cwd.split("/").filter(Boolean)) {
      element.append("/");
      path += `/${part}`;
      const link = document.createElement("a");
      link.className = "prompt-path";
      link.href = toAppPath(path);
      link.dataset.action = "cd";
      link.dataset.path = path;
      link.textContent = part;
      element.appendChild(link);
    }
    element.append("$");
  }

  function setPrompt() {
    renderPrompt(promptEl);
    syncPromptWidth();
  }

  function resizeInput() {
    inputEl.style.height = "0px";
    const lineHeight = Number.parseFloat(window.getComputedStyle(inputEl).lineHeight) || 0;
    const nextHeight = Math.max(inputEl.scrollHeight, lineHeight);
    inputEl.style.height = `${nextHeight}px`;
    if (inputHighlightEl) {
      inputHighlightEl.style.height = `${nextHeight}px`;
    }
    ensureInputVisible();
  }

  function nextAnimationFrame() {
    return new Promise((resolve) => {
      window.requestAnimationFrame(() => resolve());
    });
  }

  async function waitForCondition(test, timeoutMs = STARTUP_READY_TIMEOUT_MS) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() <= deadline) {
      if (test()) {
        return true;
      }
      await delay(STARTUP_POLL_INTERVAL_MS);
    }
    return false;
  }

  async function waitForLayoutFrames(frameCount = 2) {
    for (let frame = 0; frame < frameCount; frame += 1) {
      await nextAnimationFrame();
    }
  }

  async function waitForFontMetrics() {
    const fontSet = document.fonts;
    if (!fontSet) {
      return true;
    }

    const waits = [];
    if (typeof fontSet.load === "function") {
      const asciiProbe = document.createElement("span");
      asciiProbe.className = "line ascii-art";
      asciiProbe.setAttribute("aria-hidden", "true");
      asciiProbe.style.position = "absolute";
      asciiProbe.style.visibility = "hidden";
      asciiProbe.style.pointerEvents = "none";
      asciiProbe.style.whiteSpace = "pre";
      asciiProbe.textContent = "██████████";
      outputEl.appendChild(asciiProbe);

      const descriptors = [inputEl, promptEl, asciiProbe]
        .map((el) => {
          const style = window.getComputedStyle(el);
          const weight = style.fontWeight || "400";
          const size = style.fontSize || "1rem";
          const family = style.fontFamily || "monospace";
          return `${weight} ${size} ${family}`;
        })
        .filter(Boolean);
      asciiProbe.remove();

      const uniqueDescriptors = Array.from(new Set(descriptors));
      uniqueDescriptors.forEach((descriptor) => {
        waits.push(fontSet.load(descriptor));
      });
    }
    waits.push(fontSet.ready);

    let finished = false;
    await Promise.race([
      Promise.all(waits.map((wait) => wait.catch(() => null))).then(() => {
        finished = true;
      }),
      delay(FONT_READY_TIMEOUT_MS),
    ]);
    return finished;
  }

  function waitForBootAnimationReady() {
    if (hasBootAnimationReadiness) {
      return Promise.resolve(true);
    }

    if (bootAnimationReadyPromise) {
      return bootAnimationReadyPromise;
    }

    const pendingReadiness = (async () => {
      const readinessChecks = Promise.all([
        waitForCondition(() => appEl.classList.contains("ready")),
        waitForCondition(
          () => window.getComputedStyle(screenEl).getPropertyValue("--prompt-gap").trim().length > 0,
        ),
        waitForFontMetrics(),
      ]).then(([appReady, stylesReady, fontsReady]) => appReady && stylesReady && fontsReady);

      const ready = await readinessChecks;
      await waitForLayoutFrames(2);
      setPrompt();
      resizeInput();
      return ready;
    })();

    bootAnimationReadyPromise = pendingReadiness.then((ready) => {
      if (ready) {
        hasBootAnimationReadiness = true;
      }
      bootAnimationReadyPromise = null;
      return ready;
    }).catch(() => {
      bootAnimationReadyPromise = null;
      return false;
    });

    return bootAnimationReadyPromise;
  }

  function syncPathForRoute(routePath, replace = false) {
    const normalizedRoutePath = inferRoutePath(routePath);
    syncDocumentTitle(normalizedRoutePath);

    const targetPath = normalizePathname(toAppPath(normalizedRoutePath));
    const currentPath = normalizePathname(window.location.pathname);
    if (targetPath === currentPath) {
      return;
    }

    const method = replace ? "replaceState" : "pushState";
    try {
      window.history[method]({}, "", targetPath);
    } catch {
      // Keep terminal flow working even if history APIs are restricted.
    }
  }

  function syncPathForCwd(replace = false) {
    syncPathForRoute(cwdToRoutePath(state.cwd), replace);
  }

  function syncPathForProject(slug, replace = false) {
    const project = hasOwnEntry(projects, slug) ? projects[slug] : null;
    if (!project) {
      return;
    }

    syncPathForRoute(project.routePath, replace);
  }

  function enterGuiMode(appKey, pushState = true) {
    const app = hasOwnEntry(guiApps, appKey) ? guiApps[appKey] : null;
    if (!app) {
      return;
    }

    guiTitleTextEl.textContent = app.title;
    guiContentEl.src = app.src;
    screenEl.style.display = "none";
    guiLayerEl.classList.remove("hidden");

    if (pushState) {
      syncPathForRoute(`/x/${appKey}`, false);
    }
  }

  async function exitGuiMode() {
    guiContentEl.src = "about:blank";

    const teardown = document.createElement("div");
    teardown.className = "gui-teardown";
    const line1 = document.createElement("p");
    line1.className = "line";
    line1.textContent = "xinit: connection to X server lost";
    const line2 = document.createElement("p");
    line2.className = "line";
    line2.textContent = "waiting for X server to shut down... done";
    teardown.appendChild(line1);
    teardown.appendChild(line2);
    guiLayerEl.appendChild(teardown);

    await delay(600);

    teardown.remove();
    guiLayerEl.classList.add("hidden");
    screenEl.style.display = "";

    appendLine("xinit: server terminated", "muted");
    syncPathForCwd(false);
    inputEl.focus();
    scrollToBottom();
  }

  function setCwd(nextCwd, syncPath = false) {
    state.cwd = nextCwd;
    setPrompt();

    if (syncPath) {
      syncPathForCwd(false);
    }
  }

  function scrollToBottom() {
    screenEl.scrollTop = screenEl.scrollHeight;
  }

  function ensureInputVisible() {
    const screenRect = screenEl.getBoundingClientRect();
    const formRect = formEl.getBoundingClientRect();
    const margin = 12;
    const isOutOfView =
      formRect.bottom > screenRect.bottom - margin || formRect.top < screenRect.top + margin;

    if (isOutOfView) {
      scrollToBottom();
    }
  }

  function appendLine(text, className = "") {
    const p = document.createElement("p");
    p.className = `line ${className}`.trim();
    p.textContent = text;
    outputEl.appendChild(p);
    scrollToBottom();
    return p;
  }

  function appendHTMLLine(html, className = "") {
    const p = document.createElement("p");
    p.className = `line ${className}`.trim();
    p.innerHTML = html;
    outputEl.appendChild(p);
    scrollToBottom();
    return p;
  }

  function blockRects(ch) {
    const full = [[0, 0, 8, 16]];
    const lower = (eighths) => [[0, 16 - eighths * 2, 8, eighths * 2]];
    const left = (eighths) => [[0, 0, eighths, 16]];
    const right = (eighths) => [[8 - eighths, 0, eighths, 16]];
    const upperLeft = [0, 0, 4, 8];
    const upperRight = [4, 0, 4, 8];
    const lowerLeft = [0, 8, 4, 8];
    const lowerRight = [4, 8, 4, 8];

    switch (ch) {
      case "█": return full;
      case "▁": return lower(1);
      case "▂": return lower(2);
      case "▃": return lower(3);
      case "▄": return lower(4);
      case "▅": return lower(5);
      case "▆": return lower(6);
      case "▇": return lower(7);
      case "▀": return [[0, 0, 8, 8]];
      case "▔": return [[0, 0, 8, 2]];
      case "▉": return left(7);
      case "▊": return left(6);
      case "▋": return left(5);
      case "▌": return left(4);
      case "▍": return left(3);
      case "▎": return left(2);
      case "▏": return left(1);
      case "▐": return right(4);
      case "▕": return right(1);
      case "▖": return [lowerLeft];
      case "▗": return [lowerRight];
      case "▘": return [upperLeft];
      case "▝": return [upperRight];
      case "▙": return [upperLeft, lowerLeft, lowerRight];
      case "▛": return [upperLeft, upperRight, lowerLeft];
      case "▜": return [upperLeft, upperRight, lowerRight];
      case "▟": return [upperRight, lowerLeft, lowerRight];
      default: return [];
    }
  }

  function uniqueArtGlyphs(art) {
    return Array.from(new Set(Array.from(art).filter((ch) => ch !== " " && ch !== "\n")));
  }

  function glyphAdvance(el, offset) {
    const range = document.createRange();
    range.setStart(el.firstChild, offset);
    range.setEnd(el.firstChild, offset + 1);
    const width = range.getBoundingClientRect().width;
    range.detach();
    return width;
  }

  function blockArtNeedsFallback(renderedEl, art) {
    if (!renderedEl.firstChild) {
      return true;
    }

    if (renderedEl.scrollHeight > renderedEl.clientHeight + 1) {
      return true;
    }

    const glyphs = uniqueArtGlyphs(art);
    if (!glyphs.length) {
      return false;
    }

    const probe = document.createElement("span");
    probe.className = "line ascii-art";
    probe.setAttribute("aria-hidden", "true");
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";
    probe.style.whiteSpace = "pre";
    probe.textContent = glyphs.join("");
    outputEl.appendChild(probe);

    const widths = glyphs.map((_, index) => glyphAdvance(probe, index));
    probe.remove();

    const referenceWidth = widths[0];
    if (!Number.isFinite(referenceWidth) || referenceWidth <= 0) {
      return true;
    }

    return widths.some((width) => Math.abs(width - referenceWidth) > 0.5);
  }

  function createAsciiSvgLine(art, chipColumns = null) {
    const lines = art.split("\n");
    const columns = Math.max(...lines.map((line) => Array.from(line).length));
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ascii-art-svg");
    svg.setAttribute("viewBox", `0 0 ${columns * 8} ${lines.length * 16}`);
    svg.setAttribute("width", `${columns}ch`);
    svg.setAttribute("height", `${lines.length}em`);
    svg.setAttribute("role", chipColumns ? "group" : "img");
    svg.setAttribute("aria-label", chipColumns ? "gopoker" : art);
    svg.setAttribute("preserveAspectRatio", "xMinYMin meet");

    let chip;
    if (chipColumns) {
      chip = document.createElementNS("http://www.w3.org/2000/svg", "path");
      chip.setAttribute("class", "gopoker-chip");
      enableChipPause(chip);
      svg.appendChild(chip);
    }

    const artPath = [];
    const chipPath = [];
    lines.forEach((line, row) => {
      Array.from(line).forEach((ch, column) => {
        blockRects(ch).forEach(([x, y, width, height]) => {
          // Column bounds include only the chip that forms the first "o".
          const isChip = chip && column >= chipColumns[0] && column < chipColumns[1];
          (isChip ? chipPath : artPath).push(
            `M${column * 8 + x} ${row * 16 + y}h${width}v${height}h${-width}z`
          );
        });
      });
    });

    // Fill adjacent blocks together to avoid antialiasing seams in Firefox.
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", artPath.join(""));
    svg.appendChild(path);
    if (chip) chip.setAttribute("d", chipPath.join(""));

    const p = document.createElement("p");
    p.className = "line ascii-art ascii-art-fallback";
    p.appendChild(svg);
    return p;
  }

  function enableChipPause(chip) {
    chip.setAttribute("role", "button");
    chip.setAttribute("aria-label", "Pause chip rotation");
    chip.setAttribute("aria-pressed", "false");

    const togglePause = () => {
      chip.setAttribute("aria-pressed", chip.getAttribute("aria-pressed") !== "true");
    };
    chip.addEventListener("click", (event) => {
      event.stopPropagation();
      togglePause();
    });
  }

  function renderAsciiArt(art, chipColumns = null) {
    if (chipColumns) {
      outputEl.appendChild(createAsciiSvgLine(art, chipColumns));
      scrollToBottom();
      return;
    }

    const probe = document.createElement("p");
    probe.className = "line ascii-art";
    probe.setAttribute("aria-hidden", "true");
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";
    probe.style.whiteSpace = "pre";
    probe.textContent = art;
    outputEl.appendChild(probe);

    const needsFallback = blockArtNeedsFallback(probe, art);
    probe.remove();

    if (needsFallback) {
      outputEl.appendChild(createAsciiSvgLine(art));
      scrollToBottom();
      return;
    }

    appendLine(art, "ascii-art");
  }

  function appendEarwormPlayer() {
    const host = document.createElement("div");
    host.className = "line earworm-player";
    // The widget mounts itself right after its own script tag.
    const script = document.createElement("script");
    script.src = "https://earworm.shirkadeh.org/embed.js";
    script.onerror = () => host.remove();
    host.appendChild(script);
    outputEl.appendChild(host);
  }

  function appendBlankLine() {
    appendHTMLLine("&nbsp;");
  }

  function initialBackgammonPoints() {
    const points = Array.from({ length: 24 }, () => ({ color: "", count: 0 }));
    for (const [point, color, count] of [[11, "blue", 5], [7, "red", 3], [12, "red", 5], [16, "blue", 3]]) {
      points[point] = { color, count };
    }
    return points;
  }

  function renderBackgammonPoints(downward, points = initialBackgammonPoints(), existingRow = null) {
    // CLI left half: points 11–6 above, 12–17 below (zero-based).
    const row = existingRow || document.createElement("div");
    row.className = "backgammon-points";
    row.setAttribute("aria-hidden", "true");
    row.replaceChildren();
    for (let index = 0; index < 6; index++) {
      const pointIndex = downward ? 11 - index : 12 + index;
      const { color, count } = points[pointIndex];
      // Start each stack on the widest row, at the point's base.
      const lines = ["\\       /", " \\     / ", "  \\   /  ", "   \\ /   ", "    .    "];
      const rendered = lines.map((line, depth) => {
        if (!downward) {
          line = line.replace(/[\\/]/g, (slash) => slash === "/" ? "\\" : "/");
        }
        if (depth < count) {
          return `${line.slice(0, 4)}<span class="backgammon-chip-${color}">O</span>${line.slice(5)}`;
        }
        return line;
      });
      if (!downward) rendered.reverse();
      const outline = document.createElement("pre");
      outline.dataset.point = pointIndex;
      outline.innerHTML = rendered.join("\n");
      row.appendChild(outline);
    }
    if (!existingRow) outputEl.appendChild(row);
    return row;
  }

  function shuffledBackgammonChoices(choices) {
    for (let index = choices.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [choices[index], choices[other]] = [choices[other], choices[index]];
    }
    return choices;
  }

  function findBackgammonMoves(points, color, dice) {
    if (!dice.length) return [];
    const direction = color === "blue" ? 1 : -1;
    const choices = [];
    for (let from = 6; from <= 17; from++) {
      const to = from + direction * dice[0];
      if (points[from].color !== color || !points[from].count || to < 6 || to > 17) continue;
      // Keep every checker visible within five rows, without hits or a bar.
      if (points[to].count >= 5 || (points[to].count && points[to].color !== color)) continue;
      choices.push([from, to]);
    }
    for (const [from, to] of shuffledBackgammonChoices(choices)) {
      const next = points.map((point) => ({ ...point }));
      next[from].count--;
      next[to] = { color, count: next[to].count + 1 };
      const rest = findBackgammonMoves(next, color, dice.slice(1));
      if (rest) return [[from, to], ...rest];
    }
    return null;
  }

  function randomBackgammonTurn(points, color, opening = false) {
    const rolls = [];
    for (let first = 1; first <= 6; first++) {
      for (let second = 1; second <= 6; second++) {
        if (opening && first === second) continue;
        rolls.push(first === second ? [first, first, first, first] : [first, second]);
      }
    }
    // Try both die orders. Only choose turns that use both dice (four for doubles).
    for (const dice of shuffledBackgammonChoices(rolls)) {
      const moves = findBackgammonMoves(points, color, dice);
      if (moves) return { dice, moves };
    }
    return null;
  }

  function renderBackgammonDemo(board) {
    const [top, bottom] = board.querySelectorAll(".backgammon-points");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let points = initialBackgammonPoints();
    let color = Math.random() < 0.5 ? "blue" : "red";
    let moves = randomBackgammonTurn(points, color, true).moves;
    const redraw = () => {
      renderBackgammonPoints(true, points, top);
      renderBackgammonPoints(false, points, bottom);
    };
    redraw();
    const timer = window.setInterval(() => {
      if (document.hidden || motion.matches) return;
      if (!moves.length) {
        color = color === "blue" ? "red" : "blue";
        const turn = randomBackgammonTurn(points, color);
        if (turn) {
          moves = turn.moves;
          return; // Leave a beat between turns.
        }
        points = initialBackgammonPoints();
        color = Math.random() < 0.5 ? "blue" : "red";
        moves = randomBackgammonTurn(points, color, true).moves;
      } else {
        const [from, to] = moves.shift();
        points[from].count--;
        points[to] = { color, count: points[to].count + 1 };
      }
      redraw();
    }, 2500);
    backgammonDemoCleanups.add(() => window.clearInterval(timer));
  }

  function maxArtColumns(art) {
    return art
      .split("\n")
      .reduce((max, line) => Math.max(max, wcswidth(line)), 0);
  }

  function ensureOutputWidthProbe() {
    if (outputWidthProbeEl && outputWidthProbeEl.isConnected) {
      return outputWidthProbeEl;
    }

    const probe = document.createElement("span");
    probe.className = "line ascii-art";
    probe.setAttribute("aria-hidden", "true");
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";
    probe.style.whiteSpace = "pre";
    probe.textContent = "██████████";
    outputEl.appendChild(probe);
    outputWidthProbeEl = probe;
    return probe;
  }

  function estimateOutputColumns() {
    const style = window.getComputedStyle(outputEl);
    const paddingLeft = parseFloat(style.paddingLeft) || 0;
    const paddingRight = parseFloat(style.paddingRight) || 0;
    const contentWidth = Math.max(0, outputEl.clientWidth - paddingLeft - paddingRight);
    if (!contentWidth) {
      return 0;
    }

    const probe = ensureOutputWidthProbe();
    const width = probe.getBoundingClientRect().width;

    let charWidth = width / probe.textContent.length;
    if (!Number.isFinite(charWidth) || charWidth <= 0) {
      // Conservative fallback when probe metrics are unavailable.
      const fontSize = parseFloat(style.fontSize) || 16;
      charWidth = Math.max(1, fontSize * 0.6);
    }

    return Math.floor(contentWidth / charWidth);
  }

  function projectAsciiArt(project) {
    if (!project.asciiArt) {
      return "";
    }

    if (!project.asciiArtMobile) {
      return project.asciiArt;
    }

    const availableColumns = estimateOutputColumns();
    if (!availableColumns) {
      return window.matchMedia("(max-width: 700px)").matches ? project.asciiArtMobile : project.asciiArt;
    }

    const desktopColumns = maxArtColumns(project.asciiArt);
    if (availableColumns >= desktopColumns) {
      return project.asciiArt;
    }

    return project.asciiArtMobile;
  }

  function appendCommand(command) {
    const row = document.createElement("div");
    row.className = "line command-row";
    const promptSpan = document.createElement("span");
    promptSpan.className = "input-prompt";
    renderPrompt(promptSpan);
    const cmdSpan = document.createElement("span");
    cmdSpan.className = "cmd";
    cmdSpan.textContent = command;
    row.appendChild(promptSpan);
    row.appendChild(cmdSpan);
    outputEl.appendChild(row);
    if (shakar.active && shakar.ready && command) {
      requestShakarRowHighlight(command, cmdSpan);
    }
    scrollToBottom();
  }

  function appendEntryList(entries) {
    const row = document.createElement("div");
    row.className = "entry-list";

    entries.forEach((entry) => {
      if (entry.type === "project") {
        const a = document.createElement("a");
        a.className = "entry-link";
        a.href = entry.url;
        a.textContent = entry.label;
        a.dataset.action = "project";
        a.dataset.project = entry.slug;
        row.appendChild(a);
        return;
      }

      if (entry.type === "dir") {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "entry-link";
        button.textContent = entry.label;
        button.dataset.action = "cd";
        button.dataset.path = entry.path;
        row.appendChild(button);
        return;
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = "entry-link";
      button.textContent = entry.label;
      button.dataset.action = "cat";
      button.dataset.target = entry.target;
      if (entry.routePath) {
        button.dataset.route = entry.routePath;
      }
      row.appendChild(button);
    });

    outputEl.appendChild(row);
    scrollToBottom();
  }

  function escapeHtml(text) {
    return text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function highlightedHtml(source, spans = []) {
    const lines = source.split("\n");
    const byLine = new Map();
    for (const span of spans) {
      if (!span || !span.group || span.line < 0 || span.line >= lines.length) {
        continue;
      }

      const lineSpans = byLine.get(span.line) || [];
      lineSpans.push(span);
      byLine.set(span.line, lineSpans);
    }

    return lines.map((line, lineIndex) => {
      const lineSpans = (byLine.get(lineIndex) || [])
        .slice()
        .sort((a, b) => a.col_start - b.col_start || a.col_end - b.col_end);
      let cursor = 0;
      let html = "";

      for (const span of lineSpans) {
        const start = Math.max(cursor, Math.min(line.length, span.col_start));
        const end = Math.max(start, Math.min(line.length, span.col_end));
        if (start > cursor) {
          html += escapeHtml(line.slice(cursor, start));
        }
        if (end > start) {
          html += `<span class="hl-${escapeHtml(span.group)}">${escapeHtml(line.slice(start, end))}</span>`;
        }
        cursor = end;
      }

      if (cursor < line.length) {
        html += escapeHtml(line.slice(cursor));
      }

      return html || " ";
    }).join("\n");
  }

  function setShakarLiveHighlightFallback() {
    if (!inputHighlightEl) {
      return;
    }
    inputHighlightEl.innerHTML = escapeHtml(inputEl.value) || " ";
  }

  function requestShakarLiveHighlight() {
    if (!inputHighlightEl || !shakar.active) {
      return;
    }

    if (!shakar.ready || !shakar.worker) {
      setShakarLiveHighlightFallback();
      return;
    }

    const code = inputEl.value;
    const requestId = ++shakar.liveHighlightId;
    shakar.worker.postMessage({
      type: "highlight",
      code,
      target: "terminal-live",
      requestId,
    });
  }

  function requestShakarRowHighlight(code, el) {
    if (!shakar.ready || !shakar.worker || !el) {
      return;
    }

    const requestId = ++shakar.rowHighlightId;
    shakar.rowHighlightTargets.set(requestId, { code, el });
    shakar.worker.postMessage({
      type: "highlight",
      code,
      target: "terminal-row",
      requestId,
    });
  }

  function handleShakarHighlightResult(msg) {
    if (msg.target === "terminal-live") {
      if (msg.requestId !== shakar.liveHighlightId || !inputHighlightEl) {
        return;
      }
      inputHighlightEl.innerHTML = highlightedHtml(inputEl.value, msg.highlights || []);
      return;
    }

    if (msg.target === "terminal-row") {
      const entry = shakar.rowHighlightTargets.get(msg.requestId);
      if (!entry) {
        return;
      }
      shakar.rowHighlightTargets.delete(msg.requestId);
      entry.el.innerHTML = highlightedHtml(entry.code, msg.highlights || []);
    }
  }

  function buildAnchorHtml(url, label, external) {
    const attrs = external ? ' target="_blank" rel="noreferrer"' : "";
    return `<a class="entry-link" href="${escapeHtml(url)}"${attrs}>${escapeHtml(label)}</a>`;
  }

  function entriesForCwd(cwd) {
    if (cwd === "/projects") {
      return Object.values(projects).map((project) => ({
        type: "project",
        slug: project.name,
        label: project.name,
        url: toAppPath(project.routePath),
      }));
    }

    return [
      { type: "file", label: "about", target: "about", routePath: "/about" },
      { type: "dir", label: "projects/", path: "projects" },
    ];
  }

  function currentEntries() {
    return entriesForCwd(state.cwd);
  }

  function sortEntriesForLs(entries) {
    return entries
      .slice()
      .sort((a, b) => a.label.replace(/\/$/, "").localeCompare(b.label.replace(/\/$/, "")));
  }

  function resolveLsTarget(arg) {
    const normalizedArg = normalizeCdArg(arg);
    const strippedDotPath = normalizedArg.startsWith("./") ? normalizedArg.slice(2) : normalizedArg;

    if (!strippedDotPath || strippedDotPath === ".") {
      return { ok: true, type: "dir", cwd: state.cwd };
    }

    if (strippedDotPath === "~" || strippedDotPath === "/") {
      return { ok: true, type: "dir", cwd: "/" };
    }

    if (strippedDotPath === "..") {
      return { ok: true, type: "dir", cwd: "/" };
    }

    const absolutePath = strippedDotPath.startsWith("/")
      ? strippedDotPath
      : state.cwd === "/"
        ? `/${strippedDotPath}`
        : `${state.cwd}/${strippedDotPath}`;
    const normalizedPath = normalizePathname(absolutePath);

    if (normalizedPath === "/" || normalizedPath === "/projects") {
      return { ok: true, type: "dir", cwd: normalizedPath };
    }

    if (normalizedPath === "/about") {
      return { ok: true, type: "file", label: "about" };
    }

    const projectMatch = normalizedPath.match(/^\/projects\/([^/]+)$/);
    if (projectMatch && hasOwnEntry(projects, projectMatch[1])) {
      return { ok: true, type: "file", label: projectMatch[1] };
    }

    return { ok: false };
  }

  function doLs(arg = "") {
    const target = resolveLsTarget(arg);
    if (!target.ok) {
      appendLine(`ls: cannot access '${arg}': No such file or directory`, "error");
      return { ok: false };
    }

    if (target.type === "file") {
      appendLine(target.label);
      return { ok: true };
    }

    appendEntryList(sortEntriesForLs(entriesForCwd(target.cwd)));
    return { ok: true };
  }

  function doPwd() {
    appendLine(state.cwd);
    return { ok: true };
  }

  function doClear() {
    bootIntroEnd = null;
    screenEl.style.removeProperty("--boot-scroll-space");
    backgammonDemoCleanups.forEach((cleanup) => cleanup());
    backgammonDemoCleanups.clear();
    outputEl.textContent = "";
    // Cancel any boot scroll and start replacement content at the top.
    window.scrollTo({ top: 0, behavior: "instant" });
    return { ok: true };
  }

  function doCd(arg) {
    const normalizedArg = normalizeCdArg(arg);
    const strippedDotPath = normalizedArg.startsWith("./") ? normalizedArg.slice(2) : normalizedArg;

    if (!strippedDotPath || strippedDotPath === "~" || strippedDotPath === "/") {
      setCwd("/", true);
      return { ok: true };
    }

    if (strippedDotPath === ".") {
      return { ok: true };
    }

    if (strippedDotPath === "..") {
      setCwd("/", true);
      return { ok: true };
    }

    if (
      strippedDotPath === "projects" ||
      strippedDotPath === "/projects"
    ) {
      setCwd("/projects", true);
      return { ok: true };
    }

    if (strippedDotPath.startsWith("/")) {
      const routeState = routePathToState(strippedDotPath, { includeGuiRoutes: false });
      if (routeState && !routeState.projectSlug && !routeState.rootFile) {
        setCwd(routeState.cwd, true);
        return { ok: true };
      }
    }

    appendLine(`cd: no such file or directory: ${arg}`, "error");
    return { ok: false };
  }

  function resolveCatTarget(arg) {
    const normalizedArg = normalizeCdArg(arg);
    const strippedDotPath = normalizedArg.startsWith("./") ? normalizedArg.slice(2) : normalizedArg;

    if (!strippedDotPath || strippedDotPath === "." || strippedDotPath === "~" || strippedDotPath === "..") {
      return { ok: false, kind: "dir" };
    }

    const absolutePath = strippedDotPath.startsWith("/")
      ? strippedDotPath
      : state.cwd === "/"
        ? `/${strippedDotPath}`
        : `${state.cwd}/${strippedDotPath}`;
    const routePath = inferRoutePath(absolutePath);

    if (routePath === "/" || routePath === "/projects") {
      return { ok: false, kind: "dir" };
    }

    if (routePath === "/about") {
      return { ok: true, type: "about" };
    }

    const projectMatch = routePath.match(/^\/projects\/([^/]+)$/);
    if (projectMatch && hasOwnEntry(projects, projectMatch[1])) {
      return { ok: true, type: "project", slug: projectMatch[1] };
    }

    return { ok: false, kind: "missing" };
  }

  function doCat(arg) {
    if (!arg) {
      appendLine("cat: missing operand", "error");
      return { ok: false };
    }

    const target = resolveCatTarget(arg);
    if (!target.ok) {
      if (target.kind === "dir") {
        appendLine(`cat: ${arg}: Is a directory`, "error");
      } else {
        appendLine(`cat: ${arg}: No such file`, "error");
      }
      return { ok: false };
    }

    if (target.type === "about") {
      appendLine(aboutText);
      appendBlankLine();
      const githubFallback = appendHTMLLine(
        `GitHub: ${buildAnchorHtml("https://github.com/bkazemi", "github.com/bkazemi", true)}`
      );
      const emailFallback = appendHTMLLine(
        "Email: b &lt;at&gt; kazemi.io"
      );
      githubFallback.hidden = true;
      emailFallback.hidden = true;
      emailFallback.style.marginBottom = "0.8em";
      const showFallbacks = () => {
        githubFallback.hidden = false;
        emailFallback.hidden = false;
      };
      const host = document.createElement("div");
      host.className = "line verily-pill";
      outputEl.insertBefore(host, githubFallback);
      import(toAppPath("/assets/js/verily-embed.js"))
        .then(({ mountVerilyPills }) => mountVerilyPills(host, toAppPath))
        .then(() => {
          if (!host.isConnected) {
            showFallbacks();
            return;
          }
          githubFallback.remove();
          emailFallback.remove();
        })
        .catch(() => {
          host.remove();
          showFallbacks();
        });
      appendEarwormPlayer();
      return { ok: true };
    }

    if (target.type === "project") {
      const project = projects[target.slug];

      if (project.padCatOutput) {
        appendBlankLine();
      }

      let pointFrameStart;
      if (project.pointFrame) {
        pointFrameStart = renderBackgammonPoints(true);
        appendBlankLine();
      }

      if (project.headerLinks && project.headerLinks.length > 0) {
        const linksHtml = project.headerLinks
          .map((link) => buildAnchorHtml(link.url, link.label, link.external))
          .join("  ");
        appendHTMLLine(linksHtml);
      }

      if (project.separator) {
        appendLine(project.separator, "muted separator-line");
      }

      const asciiArt = projectAsciiArt(project);
      if (asciiArt) {
        const chipColumns = asciiArt === project.asciiArtMobile
          ? project.chipColumnsMobile : project.chipColumns;
        renderAsciiArt(asciiArt, chipColumns);
        if (project.padAfterAscii) {
          appendBlankLine();
        }
      }

      if (project.verificationPill) {
        const host = document.createElement("div");
        host.className = "line verily-pill";
        outputEl.appendChild(host);
        import(toAppPath("/assets/js/verily-embed.js"))
          .then(({ mountVerilyPills }) => mountVerilyPills(host, toAppPath))
          .catch(() => host.remove());
      }

      if (project.earwormPlayer) {
        appendEarwormPlayer();
      }

      const paragraphs = project.description.split("\n\n");
      for (const para of paragraphs) {
        appendLine(para, "desc-para");
      }

      if (project.cta) {
        appendHTMLLine(
          `${escapeHtml(project.cta.label)}: ${buildAnchorHtml(project.cta.url, project.cta.url, project.cta.external)}`
        );
      }

      if (project.linkBar && project.linkBar.length > 0) {
        if (project.padBeforeLinkBar) {
          appendBlankLine();
        }

        const linkBarHtml = project.linkBar
          .map((link) => {
            if (link.command) {
              return `<a class="entry-link" href="${escapeHtml(toAppPath("/") + "?cmd=" + encodeURIComponent(link.command))}" data-action="command" data-command="${escapeHtml(link.command)}">${escapeHtml(link.label)}</a>`;
            }
            return buildAnchorHtml(link.url, link.label, link.external);
          })
          .join(" | ");
        appendHTMLLine(linkBarHtml);
      }

      if (project.terminalHint) {
        appendBlankLine();
        appendLine(project.terminalHint);
      }

      if (project.pointFrame) {
        appendBlankLine();
        renderBackgammonPoints(false);
        const board = document.createElement("div");
        board.className = "backgammon-board";
        outputEl.insertBefore(board, pointFrameStart);
        // Enclose both point rows and the existing project content.
        while (board.nextSibling) {
          board.appendChild(board.nextSibling);
        }
        renderBackgammonDemo(board);
      }

      if (project.padCatOutput) {
        appendBlankLine();
      }

      return { ok: true };
    }

    appendLine(`cat: ${arg}: No such file`, "error");
    return { ok: false };
  }

  function doXdgOpen(arg, commandName = "xdg-open") {
    if (!arg) {
      appendLine(`${commandName}: missing operand`, "error");
      return { ok: false };
    }

    if (hasOwnEntry(guiApps, arg)) {
      return doStartx(arg);
    }

    const project = hasOwnEntry(projects, arg) ? projects[arg] : null;
    if (!project) {
      appendLine(`${commandName}: ${arg}: not found`, "error");
      return { ok: false };
    }

    simulateProjectClick(arg);
    return { ok: true };
  }

  function doHistory(arg = "") {
    const trimmedArg = arg.trim();
    const visibleHistory = commandHistory.filter((entry) => {
      const [name] = entry.split(/\s+/);
      return name !== "history";
    });
    let count = visibleHistory.length;

    if (trimmedArg) {
      if (!/^\d+$/.test(trimmedArg)) {
        appendLine("history: usage: history [n]", "error");
        return { ok: false };
      }

      count = Number.parseInt(trimmedArg, 10);
    }

    if (!visibleHistory.length || count <= 0) {
      return { ok: true };
    }

    const startIndex = Math.max(visibleHistory.length - count, 0);
    for (let i = startIndex; i < visibleHistory.length; i++) {
      const displayIndex = i + 1;
      appendLine(`${displayIndex}  ${visibleHistory[i]}`);
    }

    return { ok: true };
  }

  function doStartx(arg) {
    if (!arg) {
      appendLine("startx: no .xinitrc found; specify an app (e.g. startx shakar)", "error");
      appendLine("available apps: " + Object.keys(guiApps).join(", "), "muted");
      return { ok: false };
    }

    if (!hasOwnEntry(guiApps, arg)) {
      appendLine(`startx: unknown app '${arg}'`, "error");
      appendLine("available apps: " + Object.keys(guiApps).join(", "), "muted");
      return { ok: false };
    }

    appendLine("xinit: starting X server", "muted");
    isAnimating = true;
    window.setTimeout(() => {
      isAnimating = false;
      enterGuiMode(arg);
    }, 500);

    return { ok: true, stopChain: true };
  }

  function setShakarInputEnabled(enabled) {
    inputEl.disabled = !enabled;
    inputEl.classList.toggle("disabled", !enabled);
    formEl.style.display = enabled ? "" : "none";
    if (enabled) {
      resizeInput();
    }
  }

  function startShakarSpinner() {
    stopShakarSpinner();
    const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
    let frame = 0;
    shakar.spinnerEl = appendLine(`${frames[0]} loading shakar`, "muted");
    shakar.spinnerTimer = window.setInterval(() => {
      frame = (frame + 1) % frames.length;
      if (shakar.spinnerEl) {
        shakar.spinnerEl.textContent = `${frames[frame]} loading shakar`;
      }
    }, 80);
  }

  function stopShakarSpinner() {
    if (shakar.spinnerTimer) {
      window.clearInterval(shakar.spinnerTimer);
      shakar.spinnerTimer = null;
    }
    if (shakar.spinnerEl) {
      shakar.spinnerEl.remove();
      shakar.spinnerEl = null;
    }
  }

  function resetShakarBlock() {
    shakar.continuation = false;
    shakar.lines = [];
    shakar.nextIndent = "";
    setPrompt();
  }

  function shakarWorkerUrl() {
    return new URL(toAppPath("/assets/shakar/shakar_worker.js"), window.location.href).href;
  }

  function ensureShakarWorker() {
    if (shakar.worker) {
      return;
    }

    shakar.worker = new Worker(shakarWorkerUrl());
    shakar.worker.onmessage = (event) => {
      const msg = event.data || {};

      if (msg.type === "ready") {
        shakar.ready = true;
        shakar.pending = false;
        stopShakarSpinner();
        appendLine("shakar repl - Ctrl-D or exit to return", "muted");
        setShakarInputEnabled(true);
        setPrompt();
        requestShakarLiveHighlight();
        inputEl.focus();
        return;
      }

      if (msg.type === "highlight_result") {
        handleShakarHighlightResult(msg);
        return;
      }

      if (msg.type === "lex_probe_result") {
        const resolve = shakar.lexProbeTargets.get(msg.requestId);
        if (resolve) {
          shakar.lexProbeTargets.delete(msg.requestId);
          resolve(msg.isBlockHeader === true);
        }
        return;
      }

      if (msg.type === "repl_output") {
        if (msg.text) {
          appendLine(msg.text, msg.isError ? "error" : "");
        }
        shakar.pending = false;
        setShakarInputEnabled(true);
        setPrompt();
        requestShakarLiveHighlight();
        inputEl.focus();
        return;
      }

      if (msg.type === "output" && msg.isError) {
        appendLine(msg.text || "Failed to load Shakar.", "error");
        shakar.pending = false;
        setShakarInputEnabled(true);
        setPrompt();
        inputEl.focus();
      }
    };

    shakar.worker.onerror = (event) => {
      appendLine(`shakar: ${event.message || "worker error"}`, "error");
      shakar.pending = false;

      // A worker that errored before it ever signalled ready never came up
      // (e.g. failed to load). Drop the dead worker and leave the repl so the
      // user isn't stranded at a non-functional >>> prompt, and a later
      // `shakar` retries with a fresh worker.
      if (!shakar.ready) {
        if (shakar.worker) {
          shakar.worker.terminate();
          shakar.worker = null;
        }
        exitShakar();
        inputEl.focus();
        return;
      }

      setShakarInputEnabled(true);
      setPrompt();
      inputEl.focus();
    };
  }

  function startShakarWorker() {
    ensureShakarWorker();
    if (shakar.ready) {
      return;
    }

    shakar.pending = true;
    setShakarInputEnabled(false);
    startShakarSpinner();
    shakar.worker.postMessage({
      type: "init",
      keyBuffer: null,
      debugPyTrace: shakar.debugPyTrace,
      version: Date.now(),
    });
  }

  function exitShakar() {
    stopShakarSpinner();
    resetShakarBlock();
    shakar.active = false;
    shakar.pending = false;
    screenEl.classList.remove("shakar-mode");
    if (inputHighlightEl) {
      inputHighlightEl.textContent = "";
    }
    setShakarInputEnabled(true);
    setPrompt();
    syncPathForCwd(false);
  }

  function isLikelyShakarBlockHeader(line) {
    const stripped = line.replace(/#.*$/, "").trimEnd();
    if (!stripped.endsWith(":")) {
      return false;
    }

    const qmark = stripped.indexOf("?");
    return qmark === -1 || stripped.indexOf(":", qmark + 1) !== stripped.length - 1;
  }

  // Ask the worker's tokenizer whether a line opens a block. Resolves to a
  // boolean, or null when the runtime isn't ready and the caller should fall
  // back to the synchronous heuristic.
  function probeShakarBlockHeader(line) {
    if (!shakar.ready || !shakar.worker) {
      return Promise.resolve(null);
    }

    const requestId = ++shakar.lexProbeId;
    return new Promise((resolve) => {
      // Resolve to null on timeout so a dead/silent worker falls back to the
      // synchronous heuristic instead of freezing the REPL behind submitting.
      const timer = window.setTimeout(() => {
        shakar.lexProbeTargets.delete(requestId);
        resolve(null);
      }, SHAKAR_LEX_PROBE_TIMEOUT_MS);
      shakar.lexProbeTargets.set(requestId, (value) => {
        window.clearTimeout(timer);
        resolve(value);
      });
      shakar.worker.postMessage({ type: "lex_probe", line, requestId });
    });
  }

  // Whether a submitted line keeps the block open: an explicit backslash
  // continuation (unambiguous, no probe needed) or a block header. Prefers the
  // worker's tokenizer and falls back to isLikelyShakarBlockHeader only when the
  // runtime is still loading.
  async function lineExtendsBlock(line) {
    if (line.trimEnd().endsWith("\\")) {
      return true;
    }

    const probed = await probeShakarBlockHeader(line);
    if (probed !== null) {
      return probed;
    }

    return isLikelyShakarBlockHeader(line);
  }

  function indentForLine(line, extendsBlock) {
    const indent = line.match(/^\s*/)[0];
    return extendsBlock ? `${indent}    ` : indent;
  }

  function enterShakar() {
    shakar.active = true;
    screenEl.classList.add("shakar-mode");
    shakar.historyCursor = -1;
    shakar.historyDraft = "";
    resetShakarBlock();
    if (inputHighlightEl) {
      inputHighlightEl.textContent = "";
    }
    setPrompt();
    ensureShakarWorker();
    if (shakar.ready) {
      shakar.worker.postMessage({ type: "repl_reset" });
      appendLine("shakar repl - Ctrl-D or exit to return", "muted");
      setShakarInputEnabled(true);
      inputEl.focus();
    } else {
      startShakarWorker();
    }
    return { ok: true, stopChain: true };
  }

  function doShakar() {
    return enterShakar();
  }

  const COMMANDS = [
    { name: "help", aliases: ["?"], usage: "help | ?", run: doHelp },
    { name: "ls", usage: "ls [path]", run: doLs, complete: (arg) => getPathCompletions("ls", arg) },
    { name: "pwd", usage: "pwd", run: doPwd },
    {
      name: "cd",
      usage: "cd .. | cd ~ | cd / | cd projects | cd /projects",
      run: doCd,
      complete: (arg) => getPathCompletions("cd", arg),
    },
    { name: "cat", usage: "cat <path>", run: doCat, complete: (arg) => getPathCompletions("cat", arg) },
    {
      name: "xdg-open",
      aliases: ["open"],
      usage: "xdg-open <project> | open <project>",
      run: doXdgOpen,
      complete: (arg) => completeNames(Object.keys(projects), arg),
    },
    { name: "shakar", usage: "shakar", run: doShakar },
    {
      name: "startx",
      usage: "startx <app>",
      run: doStartx,
      complete: (arg) => completeNames(Object.keys(guiApps), arg),
    },
    { name: "history", usage: "history [n]", run: doHistory },
    { name: "home", usage: "home", run: doHome },
    { name: "clear", usage: "clear", run: doClear },
  ];
  const commandsByName = new Map(COMMANDS.flatMap((command) =>
    [command.name, ...(command.aliases || [])].map((name) => [name, command])
  ));
  const COMPLETABLE_COMMANDS = Array.from(commandsByName.keys()).sort();

  function completeNames(names, prefix) {
    return names
      .filter((name) => name.startsWith(prefix))
      .map((name) => ({ completion: name, display: name }));
  }

  function doHome() {
    doClear();
    setCwd("/", true);
    return doLs();
  }

  function doHelp() {
    appendLine("Available commands:", "muted");
    for (const command of COMMANDS) {
      appendLine(command.usage);
    }
    appendLine("Use && to chain commands (example: cd /projects && ls)", "muted");
    return { ok: true };
  }

  function runSingle(rawCommand) {
    const trimmed = rawCommand.trim();
    if (!trimmed) {
      return { ok: true };
    }

    const [name, ...rest] = trimmed.split(/\s+/);
    const arg = rest.join(" ");
    const command = commandsByName.get(name);
    if (command) {
      return command.run(arg, name);
    }

    appendLine(`${name}: command not found`, "error");
    return { ok: false };
  }

  function runCommandLine(commandLine) {
    const parts = commandLine
      .split("&&")
      .map((part) => part.trim())
      .filter(Boolean)
      .slice(0, 3);

    for (const part of parts) {
      const result = runSingle(part);
      if (result.stopChain) {
        return;
      }
      if (!result.ok) {
        return;
      }
    }
  }

  function recordShakarHistory(source) {
    if (!source.trim()) {
      return;
    }

    if (shakar.history[shakar.history.length - 1] === source) {
      return;
    }

    shakar.history.push(source);
    if (shakar.history.length > MAX_HISTORY_ENTRIES) {
      shakar.history.splice(0, shakar.history.length - MAX_HISTORY_ENTRIES);
    }
  }

  function resetShakarHistoryNavigation() {
    shakar.historyCursor = -1;
    shakar.historyDraft = "";
  }

  function navigateShakarHistory(delta) {
    if (shakar.continuation || shakar.pending || !shakar.history.length) {
      return false;
    }

    if (shakar.historyCursor === -1) {
      if (delta > 0) {
        return false;
      }
      shakar.historyDraft = inputEl.value;
      shakar.historyCursor = shakar.history.length - 1;
    } else {
      shakar.historyCursor += delta;
    }

    if (shakar.historyCursor < 0) {
      shakar.historyCursor = 0;
    } else if (shakar.historyCursor >= shakar.history.length) {
      shakar.historyCursor = -1;
      setInputValue(shakar.historyDraft);
      requestShakarLiveHighlight();
      return true;
    }

    setInputValue(shakar.history[shakar.historyCursor]);
    requestShakarLiveHighlight();
    return true;
  }

  function submitShakarSource(source) {
    if (!shakar.ready || !shakar.worker) {
      appendLine("shakar: runtime is still loading", "error");
      return;
    }

    recordShakarHistory(source);
    resetShakarHistoryNavigation();
    shakar.pending = true;
    setShakarInputEnabled(false);
    shakar.worker.postMessage({
      type: "repl_eval",
      code: source,
      debugPyTrace: shakar.debugPyTrace,
    });
  }

  function handleShakarSlash(line) {
    const stripped = line.trim();
    if (!stripped.startsWith("/")) {
      return false;
    }

    if (stripped === "/clear") {
      doClear();
      return true;
    }

    if (stripped === "/reset") {
      if (shakar.worker && shakar.ready) {
        shakar.worker.postMessage({ type: "repl_reset" });
      }
      resetShakarBlock();
      appendLine("Environment reset.");
      return true;
    }

    if (stripped.startsWith("/py-traceback")) {
      const parts = stripped.split(/\s+/);
      if (parts.length === 1) {
        shakar.debugPyTrace = !shakar.debugPyTrace;
      } else if (parts[1] === "on" || parts[1] === "off") {
        shakar.debugPyTrace = parts[1] === "on";
      } else {
        appendLine("Usage: /py-traceback [on|off]", "error");
        return true;
      }

      appendLine(`Python traceback: ${shakar.debugPyTrace ? "on" : "off"}`);
      return true;
    }

    appendLine(`Unknown command: ${stripped}`, "error");
    return true;
  }

  async function handleShakarSubmit(line) {
    resetShakarHistoryNavigation();
    lastTabInput = null;

    if (shakar.pending) {
      return;
    }

    appendCommand(line);

    if (!shakar.continuation && (line.trim() === "exit" || line.trim() === "quit")) {
      exitShakar();
      return;
    }

    if (!shakar.continuation && handleShakarSlash(line)) {
      return;
    }

    if (!shakar.continuation && !line.trim()) {
      return;
    }

    shakar.lines.push(line);

    // A blank line inside a block submits it; no need to probe the tokenizer.
    if (shakar.continuation && !line.trim()) {
      const source = shakar.lines.slice(0, -1).join("\n");
      resetShakarBlock();
      submitShakarSource(source);
      return;
    }

    const extendsBlock = await lineExtendsBlock(line);

    if (!shakar.continuation) {
      if (!extendsBlock) {
        const source = shakar.lines.join("\n");
        resetShakarBlock();
        submitShakarSource(source);
        return;
      }
      shakar.continuation = true;
    }

    shakar.nextIndent = indentForLine(line, extendsBlock);
    setPrompt();
  }

  // Drives a single REPL line submit. The continuation decision is now async
  // (it awaits the worker's tokenizer), so clear the input up front and lock
  // against a second Enter landing mid-probe, then restore the block indent.
  async function handleShakarLineSubmit() {
    if (shakar.submitting) {
      return;
    }
    shakar.submitting = true;
    try {
      const line = inputEl.value.replace(/\r/g, "");
      inputEl.value = "";
      // Repaint the highlight overlay synchronously so the just-submitted line
      // doesn't linger on the input row (echoed to output the same frame) while
      // the async worker highlight is in flight.
      setShakarLiveHighlightFallback();
      resizeInput();
      await handleShakarSubmit(line);
      inputEl.value = shakar.continuation ? shakar.nextIndent : "";
      setShakarLiveHighlightFallback();
      resizeInput();
      requestShakarLiveHighlight();
      inputEl.focus();
    } finally {
      shakar.submitting = false;
    }
  }

  function resetHistoryNavigation() {
    historyCursor = -1;
    historyDraft = "";
  }

  function recordHistory(command) {
    if (!command) {
      return;
    }

    if (commandHistory[commandHistory.length - 1] === command) {
      return;
    }

    commandHistory.push(command);
    if (commandHistory.length > MAX_HISTORY_ENTRIES) {
      commandHistory.splice(0, commandHistory.length - MAX_HISTORY_ENTRIES);
    }
  }

  function setInputValue(value) {
    inputEl.value = value;
    resizeInput();
    inputEl.setSelectionRange(value.length, value.length);
  }

  function longestCommonPrefix(strings) {
    if (!strings.length) {
      return "";
    }

    let prefix = strings[0];
    for (let i = 1; i < strings.length; i++) {
      while (!strings[i].startsWith(prefix)) {
        prefix = prefix.slice(0, -1);
      }
    }

    return prefix;
  }

  function resolveCompletionDir(partialArg) {
    if (!partialArg) {
      return { dir: state.cwd, namePrefix: "", pathPrefix: "" };
    }

    const lastSlash = partialArg.lastIndexOf("/");
    if (lastSlash === -1) {
      return { dir: state.cwd, namePrefix: partialArg, pathPrefix: "" };
    }

    const dirPart = partialArg.slice(0, lastSlash + 1);
    const namePrefix = partialArg.slice(lastSlash + 1);
    const cleaned = dirPart.replace(/\/+$/, "") || "/";

    let resolvedDir;
    if (cleaned === "/" || cleaned === "~") {
      resolvedDir = "/";
    } else if (cleaned === "/projects") {
      resolvedDir = "/projects";
    } else if (cleaned === "projects" || cleaned === "./projects") {
      resolvedDir = state.cwd === "/" ? "/projects" : null;
    } else if (cleaned === "." || cleaned === "./" || cleaned === "") {
      resolvedDir = state.cwd;
    } else {
      return null;
    }

    if (!resolvedDir) {
      return null;
    }

    const normalizedPrefix = cleaned === "~" ? "/" : dirPart;
    return { dir: resolvedDir, namePrefix, pathPrefix: normalizedPrefix };
  }

  function entryCompletionName(entry) {
    if (entry.type === "dir") {
      return entry.label.replace(/\/$/, "");
    }

    return entry.slug || entry.label;
  }

  function getPathCompletions(command, partialArg) {
    const ctx = resolveCompletionDir(partialArg);
    if (!ctx) {
      return [];
    }

    const entries = entriesForCwd(ctx.dir);

    let filtered;
    if (command === "cd") {
      filtered = entries.filter((e) => e.type === "dir");
    } else if (command === "cat") {
      filtered = entries.filter((e) => e.type === "file" || e.type === "project");
    } else {
      filtered = entries;
    }

    return filtered
      .filter((e) => entryCompletionName(e).startsWith(ctx.namePrefix))
      .map((e) => {
        const name = entryCompletionName(e);
        const suffix = e.type === "dir" ? "/" : "";
        return {
          completion: ctx.pathPrefix + name + suffix,
          display: name + suffix,
        };
      });
  }

  function getTabCompletions(input) {
    const lastAmpIdx = input.lastIndexOf("&&");
    let chainPrefix = "";
    let subCmd = input;
    if (lastAmpIdx !== -1) {
      chainPrefix = input.slice(0, lastAmpIdx + 2);
      subCmd = input.slice(lastAmpIdx + 2);
    }

    const leadingWs = subCmd.match(/^\s*/)[0];
    const trimmed = subCmd.trimStart();
    const spaceIdx = trimmed.indexOf(" ");

    if (spaceIdx === -1) {
      const partial = trimmed;
      const matches = COMPLETABLE_COMMANDS.filter((c) => c.startsWith(partial));
      return {
        type: "command",
        candidates: matches.map((m) => chainPrefix + leadingWs + m),
        displayCandidates: matches,
      };
    }

    const cmdName = trimmed.slice(0, spaceIdx);
    const afterCmd = trimmed.slice(spaceIdx);
    const arg = afterCmd.trimStart();
    const argWs = afterCmd.slice(0, afterCmd.length - arg.length);

    const command = commandsByName.get(cmdName);
    const entries = command && command.complete ? command.complete(arg) : [];

    return {
      type: "argument",
      candidates: entries.map((e) => chainPrefix + leadingWs + cmdName + argWs + e.completion),
      displayCandidates: entries.map((e) => e.display),
    };
  }

  function handleTabCompletion() {
    const currentInput = inputEl.value;
    const isDoubleTab = lastTabInput === currentInput;

    const result = getTabCompletions(currentInput);

    if (!result.candidates.length) {
      lastTabInput = currentInput;
      return;
    }

    if (result.candidates.length === 1) {
      let completed = result.candidates[0];
      if (result.type === "command" || !completed.endsWith("/")) {
        completed += " ";
      }
      setInputValue(completed);
      lastTabInput = null;
      return;
    }

    const commonPrefix = longestCommonPrefix(result.candidates);

    if (commonPrefix !== currentInput) {
      setInputValue(commonPrefix);
      lastTabInput = commonPrefix;
      return;
    }

    if (isDoubleTab) {
      appendCommand(currentInput);
      appendLine(result.displayCandidates.join("  "));
      lastTabInput = null;
    } else {
      lastTabInput = currentInput;
    }
  }

  function historyEntryForCursor(cursor) {
    if (cursor < 0 || cursor >= commandHistory.length) {
      return "";
    }

    return commandHistory[commandHistory.length - 1 - cursor];
  }

  function navigateHistoryUp() {
    if (!commandHistory.length) {
      return false;
    }

    if (historyCursor === -1) {
      historyDraft = inputEl.value;
    }

    if (historyCursor >= commandHistory.length - 1) {
      return true;
    }

    historyCursor++;
    setInputValue(historyEntryForCursor(historyCursor));
    return true;
  }

  function navigateHistoryDown() {
    if (!commandHistory.length || historyCursor === -1) {
      return false;
    }

    if (historyCursor === 0) {
      const draft = historyDraft;
      resetHistoryNavigation();
      setInputValue(draft);
      return true;
    }

    historyCursor--;
    setInputValue(historyEntryForCursor(historyCursor));
    return true;
  }

  function submitTerminalForm({ synthetic = false } = {}) {
    if (synthetic) {
      isSyntheticSubmit = true;
    }

    try {
      if (typeof formEl.requestSubmit === "function") {
        formEl.requestSubmit();
        return;
      }

      formEl.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    } finally {
      if (synthetic) {
        isSyntheticSubmit = false;
      }
    }
  }

  function delay(ms) {
    return new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });
  }

  function typingDelayMs(char = "") {
    const roll = Math.random();

    // Most keystrokes stay near the existing speed.
    if (roll < 0.78) {
      return 44 + Math.floor(Math.random() * 56);
    }

    // Short burst: occasional quick taps.
    if (roll < 0.91) {
      return 28 + Math.floor(Math.random() * 26);
    }

    // Hesitation: occasional longer pauses.
    const extraPause = char === " " ? 26 : 0;
    return 95 + extraPause + Math.floor(Math.random() * 105);
  }

  function initialTypingDelayMs() {
    return 340 + Math.floor(Math.random() * 340);
  }

  function beforeEnterDelayMs() {
    const base = 120 + Math.floor(Math.random() * 160);
    const hesitation = Math.random() < 0.3 ? 80 + Math.floor(Math.random() * 130) : 0;
    return base + hesitation;
  }

  async function simulateTypeOnly(command, renderToken) {
    inputEl.value = "";
    resizeInput();
    inputEl.focus();
    await delay(initialTypingDelayMs());

    for (const char of command) {
      if (renderToken !== latestRenderToken) {
        return;
      }

      inputEl.value += char;
      resizeInput();
      await delay(typingDelayMs(char));
    }
  }

  async function simulateTypeAndEnter(command, renderToken) {
    isAnimating = true;
    try {
      await simulateTypeOnly(command, renderToken);
      if (renderToken !== latestRenderToken) {
        return;
      }

      await delay(beforeEnterDelayMs());
      if (renderToken !== latestRenderToken) {
        return;
      }

      isAnimating = false;
      submitTerminalForm({ synthetic: true });
    } finally {
      isAnimating = false;
    }
  }

  function routeCommandForState(routeState) {
    if (routeState.projectSlug) {
      return `cat ${routeState.projectSlug}`;
    }

    if (routeState.rootFile) {
      return `cat ${routeState.rootFile}`;
    }

    return "ls";
  }

  function appendNotFoundOutput(pathname) {
    appendCommand(`file ${pathname}`);
    appendLine(`file: cannot open '${pathname}' (No such file or directory)`, "error");
    appendLine("404 not found", "error");
  }

  function setNotFoundRecoveryCommand() {
    inputEl.value = "clear && cd / && ls";
    resizeInput();
  }

  async function simulateNotFoundSequence(pathname, renderToken) {
    isAnimating = true;
    try {
      await simulateTypeOnly(`file ${pathname}`, renderToken);
      if (renderToken !== latestRenderToken) {
        return;
      }

      await delay(beforeEnterDelayMs());
      if (renderToken !== latestRenderToken) {
        return;
      }

      appendNotFoundOutput(pathname);
      await simulateTypeOnly("clear && cd / && ls", renderToken);
    } finally {
      isAnimating = false;
    }
  }

  async function runBootCommand(routeCommand, renderToken) {
    if (renderToken !== latestRenderToken) {
      return;
    }

    const canAnimate = await waitForBootAnimationReady();
    if (renderToken !== latestRenderToken) {
      return;
    }

    if (!canAnimate) {
      appendCommand(routeCommand);
      runRouteCommand(routeCommand);
      inputEl.focus();
    } else {
      await simulateTypeAndEnter(routeCommand, renderToken);
    }

    await skipBootIntroOnMobile(renderToken);
  }

  function runRouteCommand(routeCommand) {
    if (routeCommand === "shakar") {
      enterShakar();
      return;
    }

    runSingle(routeCommand);
  }

  async function runBootNotFound(pathname, renderToken) {
    if (renderToken !== latestRenderToken) {
      return;
    }

    const canAnimate = await waitForBootAnimationReady();
    if (renderToken !== latestRenderToken) {
      return;
    }

    if (!canAnimate) {
      renderNotFound(pathname);
      inputEl.focus();
    } else {
      await simulateNotFoundSequence(pathname, renderToken);
    }

    await skipBootIntroOnMobile(renderToken);
  }

  async function skipBootIntroOnMobile(renderToken) {
    await waitForLayoutFrames();
    if (renderToken !== latestRenderToken || !bootIntroEnd?.isConnected ||
        !window.matchMedia("(max-width: 700px)").matches ||
        screenEl.style.display === "none") {
      return;
    }

    const page = document.scrollingElement;
    if (!page || page.scrollHeight <= page.clientHeight + 1) {
      return;
    }

    const content = bootIntroEnd.nextElementSibling || formEl;
    const top = content.getBoundingClientRect().top + window.scrollY;
    // Ensure there is enough scroll room to move the entire intro above the viewport.
    screenEl.style.setProperty("--boot-scroll-space", `${top}px`);
    window.scrollTo({ top, behavior: "smooth" });
  }

  function simulateProjectClick(slug) {
    const project = hasOwnEntry(projects, slug) ? projects[slug] : null;
    if (!project) {
      return;
    }

    setCwd("/projects", false);
    syncPathForProject(slug, false);
    doClear();
    appendCommand(`clear && cat ${slug}`);
    runSingle(`cat ${slug}`);
  }

  function simulateRootFileClick(target, routePath = "") {
    if (!target) {
      return;
    }

    if (routePath) {
      syncPathForRoute(routePath, false);
    }

    appendCommand(`cat ${target}`);
    runSingle(`cat ${target}`);
  }

  function runDirectoryClick(path) {
    if (shakar.active) {
      exitShakar();
    }
    const normalizedPath = normalizeCdArg(path) || ".";
    const command = `cd ${normalizedPath} && ls`;
    appendCommand(command);
    const cdResult = runSingle(`cd ${normalizedPath}`);
    if (cdResult.ok) {
      runSingle("ls");
    }
  }

  function buildLastLogin(date) {
    const parts = new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZoneName: "short",
    }).formatToParts(date);

    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return `${values.weekday} ${values.month} ${values.day} ${values.hour}:${values.minute}:${values.second} ${values.timeZoneName}`;
  }

  function readLastLoginMs() {
    try {
      const raw = window.localStorage.getItem(LAST_LOGIN_KEY);
      if (!raw) {
        return null;
      }

      const parsed = Number(raw);
      if (!Number.isFinite(parsed) || parsed <= 0) {
        return null;
      }

      return parsed;
    } catch {
      return null;
    }
  }

  function writeLastLoginMs(value) {
    try {
      window.localStorage.setItem(LAST_LOGIN_KEY, String(value));
    } catch {
      // Ignore storage failures (private mode / blocked storage).
    }
  }

  function bootSession() {
    const nowMs = Date.now();
    const previousLoginMs = readLastLoginMs();
    writeLastLoginMs(nowMs);

    appendLine("The programs included with this site are free software.", "muted");
    appendLine(`Welcome to ${host} (GNU/Linux 6.18.8 x86_64)`, "muted");

    if (previousLoginMs) {
      appendLine(`Last login: ${buildLastLogin(new Date(previousLoginMs))} from this browser`, "muted");
    } else {
      appendLine("Last login: first session from this browser", "muted");
    }

    appendLine("Type 'help' for available commands.", "muted");
    appendBlankLine();
    bootIntroEnd = outputEl.lastElementChild;
  }

  function renderNotFound(pathname) {
    appendNotFoundOutput(pathname);
    setNotFoundRecoveryCommand();
  }

  function renderRoute(pathname, withBoot = false, bootCommandOverride = "") {
    latestRenderToken++;
    const renderToken = latestRenderToken;
    const normalized = inferRoutePath(pathname);
    syncDocumentTitle(normalized);
    const routeState = routePathToState(pathname);

    if (routeState && routeState.guiApp && !withBoot) {
      enterGuiMode(routeState.guiApp, false);
      return;
    }

    // Restore terminal mode if returning from GUI (e.g. browser back)
    if (!guiLayerEl.classList.contains("hidden")) {
      guiContentEl.src = "about:blank";
      guiLayerEl.classList.add("hidden");
      screenEl.style.display = "";
    }

    doClear();
    if (withBoot) {
      bootSession();
    }

    if (!routeState) {
      setCwd("/", false);
      if (withBoot) {
        runBootNotFound(normalized, renderToken);
      } else {
        renderNotFound(normalized);
        inputEl.focus();
      }
      return;
    }

    setCwd(routeState.cwd, false);
    const routeCommand = bootCommandOverride || routeCommandForState(routeState);
    if (routeState.guiApp) {
      runBootCommand(`startx ${routeState.guiApp}`, renderToken);
      return;
    }

    if (withBoot) {
      runBootCommand(routeCommand, renderToken);
    } else {
      appendCommand(routeCommand);
      runRouteCommand(routeCommand);
      inputEl.focus();
    }
  }

  screenEl.addEventListener("click", (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.matches(".entry-link, .prompt-path")) {
      return;
    }

    const action = target.dataset.action;
    if (!action) {
      return;
    }

    event.preventDefault();

    if (action === "project") {
      simulateProjectClick(target.dataset.project);
    } else if (action === "cat") {
      simulateRootFileClick(target.dataset.target, target.dataset.route || "");
    } else if (action === "cd") {
      runDirectoryClick(target.dataset.path || "");
    } else if (action === "command") {
      if (isAnimating || shakar.active || inputEl.disabled) {
        return;
      }
      simulateTypeAndEnter(target.dataset.command, latestRenderToken);
    }

    setPrompt();
    inputEl.focus({ preventScroll: action === "project" || action === "cat" });
  });

  guiCloseBtn.addEventListener("click", () => {
    exitGuiMode();
  });

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isAnimating) {
      return;
    }

    if (shakar.active) {
      handleShakarLineSubmit();
      return;
    }

    const command = inputEl.value.trim();
    if (!isSyntheticSubmit) {
      recordHistory(command);
    }
    resetHistoryNavigation();
    lastTabInput = null;
    appendCommand(command);
    runCommandLine(command);
    inputEl.value = "";
    if (shakar.active) {
      requestShakarLiveHighlight();
    }
    setPrompt();
    resizeInput();
    inputEl.focus({ preventScroll: !isSyntheticSubmit });
    if (!isSyntheticSubmit && formEl.getBoundingClientRect().bottom > window.innerHeight) {
      formEl.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  });

  // Block all user-originated input (typing, paste, IME, autofill) while the
  // boot/route command is auto-typing. Programmatic value writes from the
  // animation do not fire `beforeinput`, so they pass through untouched.
  inputEl.addEventListener("beforeinput", (event) => {
    if (isAnimating) {
      event.preventDefault();
    }
  });

  inputEl.addEventListener("input", (event) => {
    if (isAnimating) {
      event.target.value = "";
      return;
    }
    if (shakar.active) {
      resetShakarHistoryNavigation();
      requestShakarLiveHighlight();
    } else {
      resetHistoryNavigation();
    }
    lastTabInput = null;
    resizeInput();
  });

  inputEl.addEventListener("keydown", (event) => {
    const hasModifier = event.shiftKey || event.altKey || event.ctrlKey || event.metaKey;
    const isArrowUp = event.key === "ArrowUp";
    const isArrowDown = event.key === "ArrowDown";

    if (event.ctrlKey && !event.shiftKey && !event.altKey && !event.metaKey && event.key.toLowerCase() === "d" && shakar.active) {
      if (!inputEl.value && !shakar.pending) {
        event.preventDefault();
        exitShakar();
      }
      return;
    }

    if (event.ctrlKey && !event.shiftKey && !event.altKey && !event.metaKey && event.key.toLowerCase() === "c" && shakar.active) {
      event.preventDefault();
      if (!shakar.pending) {
        appendCommand(inputEl.value);
        appendLine("KeyboardInterrupt");
        resetShakarBlock();
        inputEl.value = "";
        resizeInput();
        requestShakarLiveHighlight();
      }
      return;
    }

    if (!hasModifier && (isArrowUp || isArrowDown)) {
      if (isAnimating) {
        return;
      }

      const didNavigate = shakar.active
        ? navigateShakarHistory(isArrowUp ? -1 : 1)
        : isArrowUp
          ? navigateHistoryUp()
          : navigateHistoryDown();
      if (didNavigate) {
        event.preventDefault();
      }
      return;
    }

    if (event.key === "Tab" && !hasModifier) {
      event.preventDefault();
      if (shakar.active) {
        const start = inputEl.selectionStart;
        const end = inputEl.selectionEnd;
        const value = inputEl.value;
        inputEl.value = `${value.slice(0, start)}    ${value.slice(end)}`;
        inputEl.selectionStart = start + 4;
        inputEl.selectionEnd = start + 4;
        resizeInput();
        requestShakarLiveHighlight();
      } else if (!isAnimating) {
        handleTabCompletion();
      }
      return;
    }

    if (event.key !== "Enter" || hasModifier) {
      return;
    }

    event.preventDefault();
    submitTerminalForm();
  });

  screenEl.addEventListener("click", (event) => {
    const selection = window.getSelection();
    if (selection && selection.type === "Range" && selection.toString().length > 0) {
      return;
    }

    const target = event.target;
    if (target instanceof HTMLElement && target.closest("a,button,input,textarea,label,verily-badge,.verily-pill,.earworm-player")) {
      return;
    }

    inputEl.focus();
  });

  window.addEventListener("popstate", () => {
    renderRoute(window.location.pathname, false);
  });

  window.addEventListener("resize", () => {
    setPrompt();
    resizeInput();
  });

  function consumeStartupCommand() {
    const params = new URLSearchParams(window.location.search);
    const command = params.get("cmd");
    if (command !== "shakar") {
      return "";
    }

    params.delete("cmd");
    const nextSearch = params.toString();
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`;
    try {
      window.history.replaceState({}, "", nextUrl);
    } catch {
      // Keep boot working if history APIs are restricted.
    }
    return command;
  }

  const startupCommand = consumeStartupCommand();
  const strippedPath = normalizePathname(stripBasePath(window.location.pathname));
  const inferredPath = inferRoutePath(window.location.pathname);
  if (strippedPath !== inferredPath) {
    syncPathForRoute(inferredPath, true);
  }

  setPrompt();
  resizeInput();
  renderRoute(window.location.pathname, true, startupCommand);
})();
