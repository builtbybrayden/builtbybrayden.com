/* ✦━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━✦
   EDIT ME — everything personal on the site lives in this one file.
   The blog and GitHub windows update themselves from your blog's RSS feed and the
   GitHub API; the `posts` / `repos` lists below are only a fallback if those can't load.
   ✦━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━✦ */
window.SITE = {
  name: "Brayden",
  domain: "builtbybrayden.com",
  tagline: "breaking things (ethically) · building things (on purpose)",
  email: "brayden@builtbybrayden.com",

  marquee: [
    "✦ welcome, netizen",
    "✦ 9 CVEs found + disclosed (and counting)",
    "✦ best viewed in any browser at any resolution",
    "✦ HTB rank: MASTER",
    "✦ psst: there's a flag hidden somewhere on this site",
    "✦ click the icons. drag the windows. go wild.",
  ],

  /* ── about_me.txt: a holographic "netizen ID" ── */
  profile: {
    role: "application security analyst",
    location: "united states",
    since: "2000s kid",
    photo: "https://github.com/builtbybrayden.png?size=200", // your GitHub avatar; set to null to show your initial
  },
  about: [
    "Hey, I'm Brayden. I work in application security by day and hunt real vulnerabilities in open-source software by night — nine of my findings have been assigned CVEs.",
    "I also build DevSecOps tooling and write up the technical details on my blog. Open any icon to jump to that corner of the internet.",
  ],
  stats: [
    { label: "curiosity", value: 99 },
    { label: "coffee", value: 87 },
    { label: "bug patience", value: 64 },
    { label: "sleep", value: 23 },
  ],
  facts: ["appsec", "9 CVEs", "vuln research", "devsecops", "HTB master"],

  /* ── status widget (mini player + mood ring) ── */
  status: {
    mood: "caffeinated",
    nowPlaying: "your current song — artist",
    currently: ["studying for OSCP + CISSP", "hunting CVEs in open source", "hardening my DevSecOps pipeline"],
  },

  /* ── say_hi.eml: instant-messenger window ── */
  screenName: "bbb2k",
  awayMessage: "brb, capturing flags ⚑ ~*~ leave a msg and i'll get back 2 u ~*~",

  // Desktop icons. `label` is the fake filename under the icon.
  links: [
    { id: "linkedin", label: "linkedin.lnk", name: "LinkedIn", glyph: "in", colors: ["#a9d4ff", "#2f6fe0"],
      url: "https://www.linkedin.com/in/builtbybrayden/", cta: "full profile",
      // prints out of a fax machine
      resume: {
        headline: "application security · vuln research",
        lines: [
          ["now", "Application Security Analyst"],
          ["research", "9 CVEs via coordinated disclosure"],
          ["building", "self-hosted DevSecOps pipeline"],
          ["next", "Application Security Engineer"],
        ],
        skills: ["burp suite", "semgrep", "nuclei", "python", "powershell", "docker", "azure", "active directory"],
      } },

    { id: "blog", label: "blog.htm", name: "Blog", glyph: "✎", colors: ["#ffc8ee", "#e04fae"],
      url: "https://builtbybrayden.github.io/", cta: "read the blog",
      feed: "https://builtbybrayden.github.io/rss.xml", // read live, newest first
      // fallback only (snapshot of the feed on 2026-12-03)
      posts: [
        { title: "CVE-2026-116198: The Snipe-IT Field Marked Encrypted That Stored Plaintext", date: "2026-11-07", url: "https://builtbybrayden.github.io/blog/snipeit-encrypted-field-plaintext-write/" },
        { title: "Unauthenticated by Default: Four Findings in PrivateGPT 0.6.2", date: "2026-10-30", url: "https://builtbybrayden.github.io/blog/privategpt-062-unauthenticated-by-default/" },
        { title: "CVE-2026-86765: How Editing an Asset Could Quietly Check It Out Too", date: "2026-09-19", url: "https://builtbybrayden.github.io/blog/snipeit-asset-update-checkout-bypass/" },
        { title: "CVE-2026-55516: How a Missing Check Let Snipe-IT Users Reach Into Another Company's Data", date: "2026-07-25", url: "https://builtbybrayden.github.io/blog/snipeit-maintenance-cross-tenant/" },
      ] },

    { id: "github", label: "github.exe", name: "GitHub", glyph: "</>", colors: ["#dfe2f0", "#4a4f6a"],
      url: "https://github.com/builtbybrayden", cta: "browse repos",
      // Pulled live from the GitHub API (newest pushes first, forks skipped). Fallback only:
      repos: [
        { name: "threat-feed", desc: "Threat-intel feed aggregator and Nuclei detection-triage pipeline", lang: "Python", stars: 0, url: "https://github.com/builtbybrayden/threat-feed" },
        { name: "builtbybrayden.github.io", desc: "my blog", lang: "Astro", stars: 0, url: "https://github.com/builtbybrayden/builtbybrayden.github.io" },
        { name: "algorithms-sedgewick", desc: "", lang: "Java", stars: 0, url: "https://github.com/builtbybrayden/algorithms-sedgewick" },
        { name: "northstar", desc: "", lang: "Go", stars: 0, url: "https://github.com/builtbybrayden/northstar" },
        { name: "SENTRY-PS", desc: "PowerShell-based security enumeration and risk triage tool", lang: "PowerShell", stars: 0, url: "https://github.com/builtbybrayden/SENTRY-PS" },
        { name: "NARC", desc: "Nmap Automated Report Creator", lang: "Python", stars: 0, url: "https://github.com/builtbybrayden/NARC" },
      ] },

    { id: "x", label: "x.url", name: "X", glyph: "𝕏", colors: ["#d4d4de", "#16161d"],
      url: "https://x.com/builtbybrayden", cta: "follow", handle: "@builtbybrayden",
      // messages that scroll across the pager screen
      pager: [
        "NEW MSG: follow @builtbybrayden for CVE drops + appsec notes",
        "STATUS: 9 CVES DISCLOSED. MORE IN THE PIPELINE",
        "NOW: studying for OSCP + CISSP",
        "PING ME FOR SECURITY RESEARCH, WRITE-UPS + BAD JOKES",
      ] },

    { id: "htb", label: "hackthebox.bat", name: "Hack The Box", glyph: "⬢", colors: ["#d4ff7a", "#3f8a00"],
      url: "https://profile.hackthebox.com/profile/019dc77b-7c70-704e-a016-b1513efdf8d9", cta: "view profile",
      // arcade high-score table (from your HTB profile on 2026-12-03 — update as you climb)
      scores: [
        ["RANK", "MASTER"],
        ["LEVEL", "61"],
        ["TOTAL XP", "48,595"],
        ["BEST STREAK", "7 WKS"],
      ],
      // the hidden-flag mini game. If you change it, also change the comment near the top of index.html.
      flag: "BBB{v13w_s0urc3_k1ng}",
    },
  ],

  /* Cert Binder — from your LinkedIn Licenses & certifications, 2026-12-03.
     rarity: "common" | "rare" | "legendary" (just for fun)
     status: "earned" | "in-progress" (set `progress` 0-100 for a bar, or leave it out for "studying…")
     Add `id` and `verify` (a credential URL) to any cert to show them on the back of its card.
     Certs without `verify` link to `certsVerifyFallback`; `verify: false` shows no link. */
  certsAreSamples: false,
  certsVerifyFallback: { url: "https://www.linkedin.com/in/builtbybrayden/details/certifications/", label: "see on linkedin" },
  certs: [
    { name: "Certified Penetration Testing Specialist", issuer: "Hack The Box", art: "CPTS", category: "offensive", rarity: "legendary",
      status: "earned", issued: "2026-10", id: "HTBCERT-4F9D5CAEB8", skills: ["AD attacks", "pivoting", "privesc", "reporting"],
      verify: "https://profile.hackthebox.com/profile/019dc77b-7c70-704e-a016-b1513efdf8d9/certificate/HTBCERT-4F9D5CAEB8", verifyLabel: "verify on htb" },
    { name: "Burp Suite Certified Practitioner", issuer: "PortSwigger", art: "BSCP", category: "appsec", rarity: "legendary",
      status: "earned", issued: "2026-04", id: "118CBC3786F9FCD3", skills: ["web exploitation", "burp suite", "SSRF", "deserialization"],
      verify: "https://portswigger.net/web-security/e/c/118cbc3786f9fcd3", verifyLabel: "verify on portswigger" },
    { name: "Certified Web Exploitation Specialist", issuer: "Hack The Box", art: "CWES", category: "appsec", rarity: "rare",
      status: "earned", issued: "2026-02", id: "HTBCERT-CFB5F2DC72", skills: ["web exploitation", "injection", "auth bypass"],
      verify: "https://profile.hackthebox.com/profile/019dc77b-7c70-704e-a016-b1513efdf8d9/certificate/HTBCERT-CFB5F2DC72", verifyLabel: "verify on htb" },
    { name: "CompTIA PenTest+", issuer: "CompTIA", art: "PT+", category: "offensive", rarity: "rare",
      status: "earned", issued: "2025-12", id: "d21d2c93e40746b4941d467f640cd0b4", skills: ["penetration testing", "recon", "reporting"],
      verify: "https://cp.certmetrics.com/CompTIA/en/public/verify/credential/d21d2c93e40746b4941d467f640cd0b4", verifyLabel: "verify on comptia" },
    { name: "CompTIA Advanced Security Practitioner", issuer: "CompTIA", art: "CASP+", category: "offensive", rarity: "rare",
      status: "earned", issued: "2025-12", id: "31ba1753ac48496f90a0cbb7553842bb", skills: ["security architecture", "engineering", "risk"],
      verify: "https://cp.certmetrics.com/CompTIA/en/public/verify/credential/31ba1753ac48496f90a0cbb7553842bb", verifyLabel: "verify on comptia" },
    { name: "Certified Information Security Manager", issuer: "ISACA", art: "CISM", category: "governance", rarity: "legendary",
      status: "earned", issued: "2025-12", id: "262978246", skills: ["governance", "risk management", "program management"] },
    { name: "CompTIA CySA+", issuer: "CompTIA", art: "CySA+", category: "offensive", rarity: "rare",
      status: "earned", issued: "2025-11", id: "539c6e95f4774b479c856fa254695171", skills: ["threat detection", "SIEM", "vuln management"],
      verify: "https://cp.certmetrics.com/CompTIA/en/public/verify/credential/539c6e95f4774b479c856fa254695171", verifyLabel: "verify on comptia" },
    { name: "Certified in Cybersecurity", issuer: "ISC2", art: "CC", category: "governance", rarity: "common",
      status: "earned", issued: "2025-11", id: "3182971", skills: ["security principles", "access control", "network security"],
      verify: "https://www.credly.com/badges/14ddac1a-fe30-482c-bbed-5fc10e030f6d/public_url", verifyLabel: "verify on credly" },
    { name: "ITIL 4 Leader: Digital & IT Strategy", issuer: "PeopleCert", art: "DITS", category: "itsm", rarity: "rare",
      status: "earned", issued: "2025-11", id: "GR679007887BA", skills: ["digital strategy", "IT leadership"] },
    { name: "Practical Web Pentest Associate", issuer: "TCM Security", art: "PWPA", category: "appsec", rarity: "common",
      status: "earned", issued: "2024-04", id: "345270", skills: ["web pentesting", "OWASP top 10"],
      verify: "https://api.accredible.com/v1/frontend/credential_website_embed_image/certificate/102563365?key=32815d5562114cb57a9b54a3a31d37a10dedc79a3ecf63b66570e2d6675ee21f", verifyLabel: "view certificate" },
    { name: "ITIL Foundation", issuer: "PeopleCert", art: "ITIL", category: "itsm", rarity: "common",
      status: "earned", issued: "2024-01", id: "GR671613558BA", skills: ["service management"] },
    { name: "OSCP", issuer: "OffSec", art: "OSCP", category: "offensive", rarity: "legendary",
      status: "in-progress", skills: ["active directory", "exploitation", "try harder"] },
    { name: "CISSP", issuer: "ISC2", art: "CISSP", category: "governance", rarity: "legendary",
      status: "in-progress", skills: ["security architecture", "risk", "8 domains"] },
  ],
};
