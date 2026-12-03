/* the desktop: boot screen, icons, draggable windows, and a different mini-app in every window */
(() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => matchMedia("(max-width: 720px)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  // ── helpers ──
  async function typeInto(node, text, ctx, speed = 14) {
    if (reduce) { node.textContent = text; return; }
    // advance by elapsed time, so slow or throttled timers can't make it drag
    const start = performance.now();
    let i = 0;
    while (i < text.length) {
      if (!ctx.alive) return;
      i = Math.min(text.length, Math.floor((performance.now() - start) / speed) + 1);
      node.textContent = text.slice(0, i);
      await sleep(speed);
    }
  }
  function tilt(el, max = 10) {
    if (reduce) return;
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", (0.5 - py) * max + "deg");
      el.style.setProperty("--ry", (px - 0.5) * max * 1.3 + "deg");
      el.style.setProperty("--mx", px * 100 + "%");
      el.style.setProperty("--my", py * 100 + "%");
      el.classList.add("hover");
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.classList.remove("hover");
    });
  }
  function confetti(x, y) {
    const colors = ["#ff8ad8", "#8ab8ff", "#c6ff3d", "#c9a8ff", "#ffd36e", "#6ee7ff"];
    for (let i = 0; i < 36; i++) {
      const s = document.createElement("span");
      s.className = "sparkle burst";
      s.textContent = ["✦", "✧", "★", "⚑"][i % 4];
      s.style.cssText = `left:${x}px;top:${y}px;color:${colors[i % colors.length]};--dx:${Math.random() * 320 - 160}px;--dy:${Math.random() * -260 + 60}px;font-size:${12 + Math.random() * 14}px`;
      document.body.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
  }
  const linkOut = (a) => `
    <div class="addr"><span class="label">addr</span><code>${esc(a.url.replace(/^https?:\/\//, ""))}</code></div>
    <a class="gel-btn" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.cta || "open")} ↗</a>`;

  // fetch-with-cache, so the live windows stay fast and well under GitHub's rate limit
  async function cached(key, loader, maxAgeMin = 30) {
    try {
      const c = JSON.parse(localStorage.getItem(key) || "null");
      if (c && Date.now() - c.t < maxAgeMin * 60e3) return c.v;
    } catch {}
    try {
      const v = await loader();
      try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), v })); } catch {}
      return v;
    } catch { return null; }
  }
  const safeUrl = (u, fallback) => (/^https?:\/\//i.test(u || "") ? u : fallback);
  const blogLink = (S.links || []).find((l) => l.id === "blog") || {};
  let feedPromise = null;
  const loadFeed = () => (feedPromise ||= blogLink.feed ? cached("bbb-feed", async () => {
    const res = await fetch(blogLink.feed);
    if (!res.ok) throw new Error(res.status);
    const xml = new DOMParser().parseFromString(await res.text(), "application/xml");
    return [...xml.querySelectorAll("item")]
      .map((i) => ({
        title: i.querySelector("title")?.textContent.trim() || "",
        url: safeUrl(i.querySelector("link")?.textContent.trim(), blogLink.url),
        date: i.querySelector("pubDate")?.textContent || "",
      }))
      .filter((x) => x.title)
      .sort((x, y) => new Date(y.date) - new Date(x.date));
  }) : Promise.resolve(null));

  // ── hero + status widget ──
  $("#tagline").textContent = S.tagline;
  const items = S.marquee.map((t) => `<span>${esc(t)}</span>`).join("");
  $("#marquee").innerHTML = items + items;
  $("#status").innerHTML = `
    <div class="moodrow"><span class="orb" aria-hidden="true"></span>
      <div><div class="label">mood</div><div class="mood">${esc(S.status.mood)}</div></div></div>
    <div><div class="label">latest drop</div>
      <div class="player">
        <div class="spectrum" aria-hidden="true">${Array.from({ length: 14 }, () =>
          `<i style="animation-duration:${(0.35 + Math.random() * 0.5).toFixed(2)}s;animation-delay:-${Math.random().toFixed(2)}s"></i>`).join("")}</div>
        <div class="np-scroll"><span id="npTitle"></span></div>
        <div class="np-time"><span>▶</span><a id="npLink" target="_blank" rel="noopener">read the write-up</a><span class="np-prog"><i></i></span><span id="npDate"></span></div>
      </div></div>
    <div><div class="label">currently</div>
      <ul class="currently">${S.status.currently.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>`;
  const showDrop = (post) => {
    if (!post) return;
    $("#npTitle").textContent = `${post.title} ✦ ${post.title} ✦`;
    $("#npLink").href = post.url;
    $("#npDate").textContent = new Date(post.date).toLocaleDateString([], { month: "short", day: "numeric", timeZone: "UTC" });
  };
  showDrop((blogLink.posts || [])[0]);
  loadFeed().then((posts) => posts && showDrop(posts[0]));

  // ── apps ──
  const apps = [
    { id: "about", label: "about_me.txt", name: "About me", glyph: "☺", colors: ["#f3ffb0", "#8ec214"] },
    ...((S.cves || []).length ? [{ id: "cves", label: "cve_scan.exe", name: "CVE Scanner", glyph: "⚠", colors: ["#ffd9a8", "#e0452f"] }] : []),
    ...S.links,
    { id: "certs", label: "cert_binder.exe", name: "Cert Binder", glyph: "★", colors: ["#e6d6ff", "#8a5cff"] },
    { id: "contact", label: "say_hi.eml", name: "Say hi", glyph: "✉", colors: ["#ffe7a8", "#f0a500"] },
  ];

  /* Each app returns { skin, width, html, init(el, ctx) }.
     ctx.alive goes false when the window closes; timers made with ctx.every/ctx.later are cleared then. */
  const APPS = {
    // ─── holographic netizen ID ───
    about: () => {
      const p = S.profile || {};
      return {
        skin: "id", width: 470,
        html: `
          <div class="idcard">
            <span class="id-holo" aria-hidden="true"></span>
            <div class="id-photo">${p.photo ? `<img src="${esc(p.photo)}" alt="">` : esc(S.name[0])}<span class="id-star">✦</span></div>
            <div class="id-info">
              <div class="label">netizen id · no. 0001</div>
              <h2>${esc(S.name)}</h2>
              <p>${esc(p.role)}</p>
              <p class="id-meta">LOC ${esc(p.location)} · ${esc(p.tagline || "")}</p>
              <div class="barcode" aria-hidden="true"></div>
            </div>
          </div>
          <div class="typed">${S.about.map((x) => `<p><span class="ghost">${esc(x)}</span><span class="live" aria-hidden="true"></span></p>`).join("")}</div>
          <div class="statbars">${(S.stats || []).map((s, i) => `
            <div class="stat"><span>${esc(s.label)}</span><span class="sbar"><i style="--v:${+s.value}%;--d:${300 + i * 140}ms"></i></span><b>${+s.value}</b></div>`).join("")}</div>
          <div>${(S.facts || []).map((f) => `<span class="chip">${esc(f)}</span>`).join("")}</div>`,
        async init(el, ctx) {
          tilt($(".idcard", el), 12);
          for (const live of el.querySelectorAll(".typed .live")) {
            live.classList.add("caret");
            await typeInto(live, live.previousElementSibling.textContent, ctx);
            live.classList.remove("caret");
          }
        },
      };
    },

    // ─── résumé printing out of a fax machine ───
    linkedin: (a) => {
      const r = a.resume || {};
      return {
        skin: "fax", width: 460,
        html: `
          <div class="fax">
            <div class="fax-top"><span class="led"></span><span class="fax-status">INCOMING FAX…</span><span>PG 1/1</span></div>
            <div class="fax-slot"></div>
            <div class="paper-wrap"><div class="paper">
              <div class="paper-head"><b>${esc(S.name.toUpperCase())}</b><span>${esc(r.headline || "")}</span></div>
              <ul class="paper-lines">${(r.lines || []).map(([w, x]) => `<li><span>${esc(w)}</span>${esc(x)}</li>`).join("")}</ul>
              <div class="paper-skills">SKILLS: ${esc((r.skills || []).join(" · "))}</div>
              <div class="paper-foot">-- END OF TRANSMISSION --</div>
            </div></div>
          </div>
          ${linkOut(a)}`,
        init(el, ctx) {
          ctx.later(() => {
            $(".led", el).classList.add("done");
            $(".fax-status", el).textContent = "RECEIVED ✓";
          }, reduce ? 0 : 2300);
        },
      };
    },

    // ─── newspaper front page (reads the blog's RSS feed live) ───
    blog: (a) => {
      const fmt = (d) => new Date(d).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
      const tagOf = (t) => (/^CVE-\d/i.test(t) ? "CVE" : "research");
      const front = (posts, live) => {
        const [lead, ...rest] = posts;
        return `
          <div class="news-mast">
            <div class="news-ed"><span>vol. ${new Date().getFullYear() - 1999}</span><span>${live ? '<i class="live-dot"></i>live edition' : "late edition"}</span><span>free</span></div>
            <h2>The Brayden Times</h2>
            <div class="news-ed"><span>"all the bugs fit to print"</span></div>
          </div>
          ${lead ? `<a class="news-lead" href="${esc(lead.url)}" target="_blank" rel="noopener">
            <span class="burst" aria-hidden="true">NEW!</span><span class="news-tag">${esc(tagOf(lead.title))}</span>
            <h3>${esc(lead.title)}</h3><time>${esc(fmt(lead.date))}</time></a>` : ""}
          <ul class="news-list">${rest.slice(0, 4).map((p) => `
            <li><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a><time>${esc(fmt(p.date))}</time></li>`).join("")}</ul>`;
      };
      return {
        skin: "news", width: 500,
        html: `<div class="news">${front(a.posts || [], false)}</div>${linkOut(a)}`,
        async init(el, ctx) {
          const posts = await loadFeed();
          if (posts && posts.length && ctx.alive) $(".news", el).innerHTML = front(posts, true);
        },
      };
    },

    // ─── terminal that lists repos (live from GitHub) ───
    github: (a) => {
      const user = a.url.split("/").filter(Boolean).pop();
      return {
        skin: "term", width: 520,
        html: `<div class="term" aria-live="polite"><div class="term-out"></div></div>${linkOut(a)}`,
        async init(el, ctx) {
          const out = $(".term-out", el), box = $(".term", el);
          const line = (html, cls = "") => {
            const d = document.createElement("div");
            d.className = "tl " + cls;
            d.innerHTML = html;
            out.appendChild(d);
            box.scrollTop = box.scrollHeight;
            return d;
          };
          const prompt = `<span class="ps">${esc(user.toLowerCase())}@bbb</span>:<span class="pd">~</span>$ `;
          const cmd = document.createElement("span");
          cmd.className = "caret";
          line(prompt).appendChild(cmd);
          await typeInto(cmd, "gh repo list --sort updated", ctx, 38);
          cmd.classList.remove("caret");

          let repos = a.repos || [], live = false;
          const wait = line("fetching…", "dim");
          const fresh = await cached("bbb-repos-" + user.toLowerCase(), async () => {
            const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=pushed&per_page=30`);
            if (!res.ok) throw new Error(res.status);
            const data = await res.json();
            return data
              .filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== user.toLowerCase())
              .slice(0, 6)
              .map((r) => ({ name: r.name, desc: r.description || "", lang: r.language || "—", stars: r.stargazers_count, url: r.html_url }));
          });
          wait.remove();
          if (fresh && fresh.length) { repos = fresh; live = true; }
          if (!ctx.alive) return;
          for (const r of repos) {
            line(`<span class="st">★${+r.stars || 0}</span> <a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a><span class="lg">${esc(r.lang)}</span>${r.desc ? `<div class="ds">${esc(r.desc)}</div>` : ""}`);
            await sleep(120);
            if (!ctx.alive) return;
          }
          line(live ? `${repos.length} repos · live from github ✓` : `${repos.length} repos · offline copy`, "dim");

          const colors = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", HTML: "#e34c26", CSS: "#a17cff", Shell: "#89e051", Go: "#00ADD8", Rust: "#dea584", C: "#8d93b8", "C++": "#f34b7d", Java: "#b07219", Markdown: "#6ee7ff", PowerShell: "#5aa9ff", Astro: "#ff5a03" };
          const counts = {};
          repos.forEach((r) => { if (r.lang && r.lang !== "—") counts[r.lang] = (counts[r.lang] || 0) + 1; });
          const langs = Object.entries(counts).sort((x, y) => y[1] - x[1]);
          if (langs.length) {
            line(`<div class="langbar">${langs.map(([l, n]) => `<i style="flex:${n};background:${colors[l] || "#ff8ad8"}"></i>`).join("")}</div>
              <div class="langkeys">${langs.map(([l]) => `<span style="--c:${colors[l] || "#ff8ad8"}">${esc(l)}</span>`).join("")}</div>`);
          }
          line(prompt + '<span class="caret"></span>');
        },
      };
    },

    // ─── pager / beeper ───
    x: (a) => {
      const msgs = a.pager && a.pager.length ? a.pager : [a.blurb];
      return {
        skin: "pager", width: 420,
        html: `
          <div class="pager">
            <div class="pager-top"><span>BBB·PAGE 2000</span><span class="pager-sig" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
            <div class="lcd" aria-live="polite">
              <div class="lcd-head"><span>${esc(a.handle || a.name)}</span><span class="lcd-n"></span></div>
              <div class="lcd-msg"></div>
            </div>
            <div class="pager-btns">
              <button data-pg="-1" aria-label="Previous message">◀</button>
              <button class="pager-main" data-pg="0" aria-label="Replay message">●</button>
              <button data-pg="1" aria-label="Next message">▶</button>
            </div>
          </div>
          ${linkOut(a)}`,
        init(el, ctx) {
          let i = 0;
          const msg = $(".lcd-msg", el), n = $(".lcd-n", el), dev = $(".pager", el);
          const show = () => {
            msg.textContent = msgs[i];
            n.textContent = `${i + 1}/${msgs.length}`;
            for (const node of [msg, dev]) { node.classList.remove("go"); void node.offsetWidth; node.classList.add("go"); }
          };
          const next = () => { i = (i + 1) % msgs.length; show(); };
          show();
          let timer = ctx.every(next, 5000);
          $(".pager-btns", el).addEventListener("click", (e) => {
            const b = e.target.closest("[data-pg]");
            if (!b) return;
            i = (i + Number(b.dataset.pg) + msgs.length) % msgs.length;
            show();
            ctx.clear(timer);
            timer = ctx.every(next, 5000);
          });
        },
      };
    },

    // ─── arcade cabinet + hidden-flag CTF ───
    htb: (a) => ({
      skin: "arcade", width: 450,
      html: `
        <div class="arcade">
          <div class="arc-title">HACKER MODE</div>
          <div class="arc-sub">★ HIGH SCORES ★</div>
          <table class="scores">${(a.scores || []).map(([k, v], i) => `
            <tr style="--d:${200 + i * 180}ms"><td>${i + 1}${["ST", "ND", "RD"][i] || "TH"}</td><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table>
          <div class="coin">INSERT COIN</div>
          <form class="ctf" autocomplete="off">
            <label class="label" for="flagIn">a flag is hidden somewhere on this site</label>
            <div class="ctf-row"><input id="flagIn" placeholder="BBB{...}" spellcheck="false"><button class="gel-btn small">submit</button></div>
            <p class="ctf-msg" aria-live="polite"></p>
          </form>
        </div>
        ${a.badge ? `<img class="badge" src="${esc(a.badge)}" alt="${esc(a.name)} profile badge" loading="lazy">` : ""}
        ${linkOut(a)}`,
      init(el) {
        const form = $(".ctf", el), input = $("input", form), msg = $(".ctf-msg", form);
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const ok = a.flag && input.value.trim().toLowerCase() === a.flag.toLowerCase();
          msg.className = "ctf-msg " + (ok ? "ok" : "no");
          if (ok) {
            msg.textContent = "FLAG ACCEPTED ✦ +1000 PTS ✦ you'd fit right in";
            const r = input.getBoundingClientRect();
            confetti(r.left + r.width / 2, r.top);
          } else {
            msg.textContent = input.value.trim() ? "ACCESS DENIED. hint: sources are worth viewing" : "enter a flag, hacker";
            form.classList.remove("go"); void form.offsetWidth; form.classList.add("go");
          }
        });
      },
    }),

    // ─── antivirus-style CVE scanner ───
    cves: () => {
      const rank = (c) => (c.score != null ? c.score : { critical: 9.5, high: 7.5, moderate: 5, medium: 5, low: 2 }[c.severity] || 0);
      const sev = (c) => {
        const r = rank(c);
        return r >= 9 ? "critical" : r >= 7 ? "high" : r >= 4 ? "medium" : "low";
      };
      const list = [...S.cves].sort((x, y) => rank(y) - rank(x));
      const products = [...new Set(list.map((c) => c.product))];
      const top = Math.max(...list.map((c) => c.score || 0));
      const files = ["app/Http/Controllers/Api/AssetsController.php", "private_gpt/server/chunks/chunks_router.py", "app/Models/Ldap.php",
        "private_gpt/settings/settings.py", "app/Http/Controllers/Auth/SamlController.php", "private_gpt/server/ingest/ingest_router.py",
        "app/Http/Controllers/Auth/LoginController.php", "app/Models/CustomField.php", "app/Http/Controllers/AssetMaintenancesController.php"];
      return {
        skin: "av", width: 580,
        html: `
          <div class="av">
            <div class="av-head"><span class="av-logo" aria-hidden="true">⛨</span>
              <div><b>BRAYDEN ANTIVIRUS 2000</b><small>open-source vulnerability research engine · v9.0</small></div></div>
            <div class="av-scan" aria-hidden="true">
              <div class="av-status">scanning ${products.map(esc).join(" + ")}…</div>
              <div class="av-bar"><i></i></div>
              <div class="av-file">&nbsp;</div>
            </div>
            <div class="av-summary" hidden>
              <span class="av-big">${list.length}</span>
              <span>vulnerabilities found · <b>${list.length} CVEs assigned</b>${top ? ` · highest CVSS <b>${top}</b>` : ""}<br>
              <small>found in an isolated lab · reported via coordinated disclosure</small></span>
            </div>
            <ol class="av-list">${list.map((c, i) => `
              <li class="sev-${sev(c)}" style="--d:${i * 90}ms">
                <button class="av-row" aria-expanded="false" aria-controls="cve-${i}">
                  <span class="sev">${sev(c).toUpperCase()}${c.score != null ? ` ${c.score}` : ""}</span>
                  <span class="cve-id">${esc(c.id)}</span><span class="prod">${esc(c.product)}</span>
                  <span class="ttl">${esc(c.title)}</span><span class="chev" aria-hidden="true">▸</span>
                </button>
                <div class="av-detail" id="cve-${i}" hidden>
                  <p>${esc(c.summary)}</p>
                  <div class="actions">
                    ${c.writeup ? `<a class="gel-btn small" href="${esc(c.writeup)}" target="_blank" rel="noopener">read write-up ↗</a>` : ""}
                    ${c.advisory ? `<a class="gel-btn small blue" href="${esc(c.advisory.url)}" target="_blank" rel="noopener">${esc(c.advisory.label)} ↗</a>` : ""}
                  </div>
                </div>
              </li>`).join("")}</ol>
          </div>`,
        async init(el, ctx) {
          const av = $(".av", el), bar = $(".av-bar i", el), file = $(".av-file", el);
          $(".av-list", el).addEventListener("click", (e) => {
            const b = e.target.closest(".av-row");
            if (!b) return;
            const open = b.getAttribute("aria-expanded") !== "true";
            b.setAttribute("aria-expanded", String(open));
            $("#" + b.getAttribute("aria-controls"), el).hidden = !open;
          });
          if (!reduce) {
            const start = performance.now(), dur = 2200;
            while (ctx.alive) {
              const k = Math.min(1, (performance.now() - start) / dur);
              bar.style.width = k * 100 + "%";
              file.textContent = "› " + files[Math.min(files.length - 1, Math.floor(k * files.length))];
              if (k >= 1) break;
              await sleep(90);
            }
          }
          if (!ctx.alive) return;
          $(".av-scan", el).hidden = true;
          $(".av-summary", el).hidden = false;
          av.classList.add("done");
        },
      };
    },

    // ─── CRT TV playing your talks ───
    youtube: (a) => {
      const vids = a.videos || [];
      const fmt = (d) => new Date(d + "T12:00").toLocaleDateString([], { month: "short", year: "numeric" });
      return {
        skin: "tv", width: 540,
        html: `
          <div class="tv">
            <div class="tv-body">
              <div class="tv-screen">
                <div class="tv-static" aria-hidden="true"></div>
                <div class="tv-osd" aria-hidden="true"><span class="tv-ch">CH 01</span><span class="tv-rec">● LIVE</span></div>
                <button class="tv-play" type="button"><span class="tv-play-icon" aria-hidden="true">▶</span><span class="tv-now"></span></button>
              </div>
              <div class="tv-side" aria-hidden="true"><span class="knob"></span><span class="knob small"></span><span class="tv-grille"></span><span class="tv-led"></span></div>
            </div>
            <div class="tv-brand">BBB·VISION <small>stereo · ${vids.length} channels</small></div>
            <ol class="tv-guide" aria-label="Talks">${vids.map((v, i) => `
              <li><button type="button" data-ch="${i}" aria-pressed="${i === 0}">
                <span class="tv-guide-ch">CH ${String(i + 1).padStart(2, "0")}</span>
                <span class="tv-guide-ttl">${esc(v.title)}<small>${esc(v.event)} · ${esc(fmt(v.date))}</small></span>
              </button></li>`).join("")}</ol>
          </div>
          ${linkOut(a)}`,
        init(el, ctx) {
          if (!vids.length) return;
          let ch = 0, playing = false;
          const screen = $(".tv-screen", el), play = $(".tv-play", el);
          const tune = () => {
            const v = vids[ch];
            $(".tv-ch", el).textContent = "CH " + String(ch + 1).padStart(2, "0");
            $(".tv-now", el).textContent = `${v.title} — ${v.event}`;
            el.querySelectorAll("[data-ch]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.ch === ch)));
            screen.classList.remove("flick"); void screen.offsetWidth; screen.classList.add("flick");
            const old = $("iframe", screen);
            if (old) old.remove();
            if (playing) {
              // only now does anything load from YouTube (privacy-enhanced domain, no cookies until played)
              const f = document.createElement("iframe");
              f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0&modestbranding=1`;
              f.title = `${v.title} — ${v.event}`;
              f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
              f.referrerPolicy = "strict-origin-when-cross-origin";
              screen.appendChild(f);
            }
            screen.classList.toggle("on", playing);
          };
          play.addEventListener("click", () => { playing = true; tune(); });
          $(".tv-guide", el).addEventListener("click", (e) => {
            const b = e.target.closest("[data-ch]");
            if (b) { ch = +b.dataset.ch; tune(); }
          });
          tune();
        },
      };
    },

    // ─── cert binder teaser ───
    certs: () => {
      const earned = S.certs.filter((c) => c.status !== "in-progress").length;
      return {
        skin: "holo", width: 440,
        html: `<p>Every badge, cert, and credential — collected as holographic trading cards. Tilt them, flip them, verify them.</p>
          <div class="mini-cards" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
          <p><b>${earned}</b> collected · <b>${S.certs.length - earned}</b> loading</p>
          <a class="gel-btn" href="certs.html">open the binder →</a>`,
      };
    },

    // ─── instant messenger ───
    contact: () => ({
      skin: "im", width: 420,
      html: `
        <div class="im-away"><span class="label">away message</span><p>${esc(S.awayMessage)}</p></div>
        <div class="im-log" aria-live="polite"></div>
        <form class="im-form">
          <textarea rows="2" placeholder="type a message…" aria-label="Message to ${esc(S.name)}"></textarea>
          <div class="im-tools">
            <span class="im-fmt" aria-hidden="true"><b>B</b><i>I</i><u>U</u><span>☺</span></span>
            <button class="gel-btn small blue">send ✉</button>
          </div>
        </form>
        <div class="addr"><span class="label">or</span><code>${esc(S.email)}</code><button class="gel-btn small" type="button" data-copy="${esc(S.email)}">copy</button></div>`,
      async init(el, ctx) {
        const log = $(".im-log", el), form = $(".im-form", el), ta = $("textarea", el);
        const say = (who, text, me) => {
          const p = document.createElement("p");
          p.innerHTML = `<b class="${me ? "me" : "them"}">${esc(who)}:</b> ${esc(text)}`;
          log.appendChild(p);
          log.scrollTop = log.scrollHeight;
        };
        const typing = async (ms) => {
          const p = document.createElement("p");
          p.className = "im-typing";
          p.innerHTML = `${esc(S.screenName)} is typing<span>.</span><span>.</span><span>.</span>`;
          log.appendChild(p);
          log.scrollTop = log.scrollHeight;
          await sleep(ms);
          p.remove();
        };
        log.innerHTML = `<p class="im-sys">✦ ${esc(S.screenName)} has signed on ✦</p>`;
        await typing(1200);
        if (!ctx.alive) return;
        say(S.screenName, "hey!! type a message below and hit send — it'll open in your email app ✦");

        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const text = ta.value.trim();
          if (!text) { ta.focus(); return; }
          say("you", text, true);
          ta.value = "";
          location.href = `mailto:${S.email}?subject=${encodeURIComponent("hi from " + S.domain)}&body=${encodeURIComponent(text)}`;
          await typing(900);
          if (ctx.alive) say(S.screenName, "it's in your outbox now — hit send there and i'll get back 2 u :)");
        });
        ta.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
        });
      },
    }),

    // ─── fallback for any extra link you add to config ───
    _link: (a) => ({
      skin: "default", width: 440,
      html: `<div class="loadbar"><span class="track"><i></i></span><span>connecting…</span></div>
        <div class="linkcard">${tileHTML(a)}<div><h2>${esc(a.name)}</h2><p>${esc(a.blurb || "")}</p></div></div>
        ${linkOut(a)}`,
    }),
  };

  $("#icons").innerHTML = apps
    .map((a) => `<button class="icon" data-app="${a.id}">${tileHTML(a)}<span class="icon-label">${esc(a.label)}</span></button>`)
    .join("");
  $("#icons").addEventListener("click", (e) => {
    const b = e.target.closest("[data-app]");
    if (b) openApp(b.dataset.app);
  });

  // ── window manager ──
  const layer = $("#windows"), tasks = $("#tasks");
  const wins = new Map();
  let z = 20, cascade = 0;

  function focus(id) {
    wins.forEach((w, k) => {
      const on = k === id && !w.el.hidden;
      w.el.classList.toggle("active", on);
      w.task.classList.toggle("active", on);
    });
    const w = wins.get(id);
    if (w) w.el.style.zIndex = ++z;
  }

  function topmost() {
    let best = null, bz = -1;
    wins.forEach((w, k) => { const wz = +w.el.style.zIndex; if (!w.el.hidden && wz > bz) { bz = wz; best = k; } });
    return best;
  }

  function openApp(id) {
    const a = apps.find((x) => x.id === id);
    if (!a) return;
    if (wins.has(id)) { wins.get(id).el.hidden = false; focus(id); return; }

    const app = (APPS[id] || APPS._link)(a);
    const timers = [];
    const ctx = {
      alive: true,
      every: (fn, ms) => { const h = setInterval(fn, ms); timers.push(h); return h; },
      later: (fn, ms) => { const h = setTimeout(fn, ms); timers.push(h); return h; },
      clear: (h) => { clearInterval(h); clearTimeout(h); },
      stop() { this.alive = false; timers.forEach((h) => { clearInterval(h); clearTimeout(h); }); },
    };

    const el = document.createElement("article");
    el.className = `win panel skin-${app.skin}`;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", a.name);
    el.innerHTML = `
      <header class="bar"><span class="bar-title">${tileHTML(a, "mini")}${esc(a.label)}</span>
        <span class="wbtns"><button class="wb min" data-act="min" aria-label="Minimize ${esc(a.name)}"></button>
        <button class="wb close" data-act="close" aria-label="Close ${esc(a.name)}"></button></span></header>
      <div class="win-body">${app.html}</div>`;

    if (!isMobile()) {
      const W = Math.min(app.width || 440, innerWidth * 0.92);
      el.style.width = W + "px";
      const baseX = innerWidth / 2 - W / 2 + (innerWidth > 1100 ? 60 : 0);
      el.style.left = Math.max(16, Math.min(innerWidth - W - 16, baseX + cascade * 30)) + "px";
      el.style.top = Math.max(16, Math.min(innerHeight - 420, (innerWidth > 1100 ? 230 : 120) + cascade * 30)) + "px";
      cascade = (cascade + 1) % 6;
    }
    layer.appendChild(el);
    if (!isMobile()) {
      // keep the whole window above the taskbar
      const maxTop = innerHeight - 56 - el.offsetHeight;
      el.style.top = Math.max(16, Math.min(parseFloat(el.style.top), maxTop)) + "px";
    }

    const task = document.createElement("button");
    task.className = "task";
    task.innerHTML = `${tileHTML(a, "mini")}<span class="t-name">${esc(a.name)}</span>`;
    task.setAttribute("aria-label", a.name);
    task.addEventListener("click", () => {
      const w = wins.get(id);
      if (w.el.hidden || !w.el.classList.contains("active")) { w.el.hidden = false; focus(id); }
      else minimize(id);
    });
    tasks.appendChild(task);

    wins.set(id, { el, task, ctx });
    el.addEventListener("pointerdown", () => focus(id));
    el.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "close") close(id);
      if (act === "min") minimize(id);
      const c = e.target.closest("[data-copy]");
      if (c && navigator.clipboard) {
        navigator.clipboard.writeText(c.dataset.copy).then(() => {
          c.textContent = "copied ✓";
          setTimeout(() => (c.textContent = "copy"), 1500);
        });
      }
    });
    makeDraggable(el, $(".bar", el));
    focus(id);
    app.init?.(el, ctx);
  }

  function minimize(id) {
    wins.get(id).el.hidden = true;
    focus(topmost());
  }

  function close(id) {
    const w = wins.get(id);
    if (!w) return;
    w.ctx.stop();
    wins.delete(id);
    w.task.remove();
    w.el.classList.add("closing");
    setTimeout(() => w.el.remove(), 180);
    focus(topmost());
  }

  function makeDraggable(el, handle) {
    handle.addEventListener("pointerdown", (e) => {
      if (isMobile() || e.button !== 0 || e.target.closest("button")) return;
      const r = el.getBoundingClientRect();
      const ox = e.clientX - r.left, oy = e.clientY - r.top;
      handle.setPointerCapture(e.pointerId);
      el.classList.add("dragging");
      const move = (ev) => {
        el.style.left = Math.min(innerWidth - 80, Math.max(80 - r.width, ev.clientX - ox)) + "px";
        el.style.top = Math.min(innerHeight - 90, Math.max(0, ev.clientY - oy)) + "px";
      };
      const up = () => {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
        handle.removeEventListener("pointercancel", up);
        el.classList.remove("dragging");
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
      handle.addEventListener("pointercancel", up);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("#startMenu").hidden && !e.target.closest?.("input, textarea")) {
      const t = topmost();
      if (t) close(t);
    }
  });

  // a little something for people who open devtools
  console.log("%c✦ builtbybrayden ✦%c\nnosy. i like that. the flag isn't in here though — try viewing the page source.",
    "font:800 20px sans-serif;color:#8a7bff", "font:12px monospace;color:#4b4578");

  // ── boot sequence ──
  const boot = $("#boot");
  const welcome = () => { if (innerWidth > 1100) openApp("about"); };

  if (document.documentElement.classList.contains("booted")) {
    boot.remove();
    welcome();
  } else {
    const lines = [
      "BRAYDEN BIOS v2.0.0.1  (c) 2000–" + new Date().getFullYear(),
      "checking memory ........ 640K (should be enough)",
      "loading personality.dll ........ OK",
      "mounting /dev/creativity ........ OK",
      "dialing builtbybrayden.com ☎ ~~ ≈≈ ~~",
      "CONNECTED @ 56.6 kbps",
      "",
      "welcome, netizen ✦",
    ];
    const log = $("#bootLog"), bar = $("#bootBar");
    let i = 0, finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      boot.classList.add("off");
      try { sessionStorage.setItem("bbb-boot", "1"); } catch {}
      setTimeout(() => boot.remove(), 550);
      setTimeout(welcome, 300);
    };
    const step = () => {
      if (finished) return;
      if (i < lines.length) {
        log.textContent += lines[i++] + "\n";
        bar.style.width = (i / lines.length) * 100 + "%";
        setTimeout(step, 180 + Math.random() * 160);
      } else setTimeout(finish, 600);
    };
    step();
    boot.addEventListener("click", finish);
    addEventListener("keydown", finish, { once: true });
  }
})();
