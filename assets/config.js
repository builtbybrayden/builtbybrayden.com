/* ✦━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━✦
   EDIT ME — everything personal on the site lives in this one file.
   The blog and GitHub windows update themselves from your blog's RSS feed and the
   GitHub API; the `posts` / `repos` lists below are only a fallback if those can't load.
   ✦━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━✦ */
window.SITE = {
  name: "Brayden",
  domain: "builtbybrayden.com",
  tagline: "professionally suspicious of your inputs",
  email: "brayden@builtbybrayden.com",

  marquee: [
    "✦ welcome, netizen",
    "✦ 9 CVEs found + disclosed (and counting)",
    "✦ best viewed in any browser at any resolution",
    "✦ HTB rank: MASTER",
    "✦ now showing: my talks at Atlanta OWASP + BSides Atlanta",
    "✦ psst: there's a flag hidden somewhere on this site",
    "✦ click the icons. drag the windows. go wild.",
  ],

  /* ── about_me.txt: a holographic "netizen ID" ── */
  profile: {
    role: "application security analyst",
    location: "atlanta, ga",
    tagline: "9 CVEs disclosed",
    photo: "assets/img/avatar.jpg", // your GitHub avatar, saved locally; set to null to show your initial
  },
  about: [
    "Hey, I'm Brayden. I've always wanted to know how things break, and these days I do it for a living in application security. That curiosity has led to nine CVEs in open-source software, each one responsibly disclosed and written up on my blog.",
    "I share what I learn on stage at local security conferences, and I'm always chasing the next find. Click any icon to jump to that corner of the internet.",
  ],
  stats: [
    { label: "curiosity", value: 99 },
    { label: "coffee", value: 87 },
    { label: "bug patience", value: 64 },
    { label: "sleep", value: 23 },
  ],
  facts: ["appsec", "9 CVEs", "vuln research", "devsecops", "HTB master", "conference speaker"],

  /* ── status widget (mood ring + "latest drop" player, which shows your newest blog post live) ── */
  status: {
    mood: "caffeinated",
    currently: ["CVE #10 is loading… ▓▓▓▓▓░░░", "studying for OSCP + CISSP", "refilling the coffee ☕"],
  },

  /* ── cve_scan.exe: the antivirus-style CVE scanner ──
     score: CVSS number, or null with a severity word ("moderate" / "low") when the advisory gives no score. */
  cves: [
    { id: "CVE-2026-55516", product: "Snipe-IT", score: 7.7, title: "Cross-tenant data exposure in multi-company mode",
      summary: "A missing ownership check on maintenance records let a user in one company attach or re-point records onto another company's equipment.",
      writeup: "https://builtbybrayden.github.io/blog/snipeit-maintenance-cross-tenant/",
      advisory: { label: "GHSA-575r-357h-fhch", url: "https://github.com/grokability/snipe-it/security/advisories/GHSA-575r-357h-fhch" } },
    { id: "CVE-2026-138434", product: "PrivateGPT", score: 7.3, title: "API authentication disabled by default",
      summary: "The shipped config turns auth off, swapping the real check for a stub that approves every request, and the launcher binds to all interfaces — anyone who can reach the port can list, read, poison or delete the private document collection.",
      writeup: "https://builtbybrayden.github.io/blog/privategpt-062-unauthenticated-by-default/#pgpt-004-authentication-is-off-and-the-server-is-listening",
      advisory: { label: "VDB-445258", url: "https://vuldb.com/vuln/445258" } },
    { id: "CVE-2026-86765", product: "Snipe-IT", score: 6.5, title: "Checkout authorization bypass via asset update",
      summary: "A role with only asset-edit rights (checkout explicitly denied) could still check out equipment by pushing assignment fields through a different, ungated endpoint.",
      writeup: "https://builtbybrayden.github.io/blog/snipeit-asset-update-checkout-bypass/",
      advisory: { label: "GHSA-6g2g-83pc-6365", url: "https://github.com/grokability/snipe-it/security/advisories/GHSA-6g2g-83pc-6365" } },
    { id: "CVE-2026-138433", product: "PrivateGPT", score: 5.3, title: "Unbounded result count on chunk search",
      summary: "The limit and prev_next_chunks parameters on /v1/chunks have no upper bound, so one request can ask for billions of results and force an arbitrarily expensive vector search.",
      writeup: "https://builtbybrayden.github.io/blog/privategpt-062-unauthenticated-by-default/#pgpt-002-ask-for-two-billion-results",
      advisory: { label: "VDB-445257", url: "https://vuldb.com/vuln/445257" } },
    { id: "CVE-2026-138432", product: "PrivateGPT", score: 5.3, title: "No size limit on document ingest",
      summary: "The ingest endpoints read the entire upload into memory, write it to disk and embed it without ever checking its size, so memory, disk and compute grow with whatever the client sends.",
      writeup: "https://builtbybrayden.github.io/blog/privategpt-062-unauthenticated-by-default/#pgpt-001-no-limit-on-how-much-you-can-upload",
      advisory: { label: "VDB-445256", url: "https://vuldb.com/vuln/445256" } },
    { id: "CVE-2026-116201", product: "Snipe-IT", score: null, severity: "moderate", title: "SAML SSO assertion replay",
      summary: "A non-atomic nonce check with no database uniqueness constraint let one captured SAML assertion be replayed into multiple concurrent sessions, so revoking one left the others alive.",
      writeup: "https://builtbybrayden.github.io/blog/snipeit-saml-assertion-replay/",
      advisory: { label: "GHSA-w49g-f2jc-qxhg", url: "https://github.com/grokability/snipe-it/security/advisories/GHSA-w49g-f2jc-qxhg" } },
    { id: "CVE-2026-116200", product: "Snipe-IT", score: null, severity: "moderate", title: "LDAP StartTLS downgrade to cleartext",
      summary: "The login code never checked whether the StartTLS upgrade succeeded, so a failed or stripped handshake sent the service-account and every user password in cleartext while login still looked normal.",
      writeup: "https://builtbybrayden.github.io/blog/snipeit-ldap-starttls-downgrade/",
      advisory: { label: "GHSA-wx48-r3qh-jvh5", url: "https://github.com/grokability/snipe-it/security/advisories/GHSA-wx48-r3qh-jvh5" } },
    { id: "CVE-2026-116199", product: "Snipe-IT", score: null, severity: "moderate", title: "Google SSO accepted deactivated users",
      summary: "The active-account check ran on every login path except Google sign-in, so a deactivated user whose Google identity was still live could log back in at their original permission level.",
      writeup: "https://builtbybrayden.github.io/blog/snipeit-google-sso-deactivated-user/",
      advisory: { label: "GHSA-xf36-wx48-5rqp", url: "https://github.com/grokability/snipe-it/security/advisories/GHSA-xf36-wx48-5rqp" } },
    { id: "CVE-2026-116198", product: "Snipe-IT", score: null, severity: "low", title: "Plaintext written to encrypted custom fields",
      summary: "One asset-creation API path skipped encryption but still wrote the value when the caller lacked the encrypted-fields permission, storing plaintext in a column flagged as encrypted.",
      writeup: "https://builtbybrayden.github.io/blog/snipeit-encrypted-field-plaintext-write/",
      advisory: { label: "GHSA-jh4g-98fm-jcqc", url: "https://github.com/grokability/snipe-it/security/advisories/GHSA-jh4g-98fm-jcqc" } },
  ],

  /* ── visitor stats: free, cookie-free GoatCounter (https://www.goatcounter.com).
     Sign up, then put your site code here, e.g. "builtbybrayden" for builtbybrayden.goatcounter.com. ── */
  analytics: { goatcounter: "builtbybrayden" },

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

    { id: "youtube", label: "talks.avi", name: "YouTube", glyph: "▶", colors: ["#ffc2c2", "#e0002f"],
      url: "https://www.youtube.com/@builtbybrayden1", cta: "subscribe",
      // the CRT TV — newest first. Add new talks/videos here (the id is the part after watch?v= ).
      videos: [
        { id: "2YduxmUbHqI", title: "We're Gonna Need A Bigger Lab", event: "Atlanta OWASP", date: "2026-11-21" },
        { id: "W418eMw0w9s", title: "Chat CVE", event: "BSides Atlanta 2026", date: "2026-10-05" },
      ] },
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
