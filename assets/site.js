/* shared bits: twinkles, sparkle cursor, clock, visit counter, start menu */
window.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
window.tileHTML = (a, cls = "") =>
  `<span class="tile ${cls}" style="--c1:${esc(a.colors[0])};--c2:${esc(a.colors[1])}" aria-hidden="true"><span class="glyph">${esc(a.glyph)}</span></span>`;

(() => {
  const S = window.SITE;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };

  // twinkling stars
  const bg = document.querySelector(".bg");
  if (bg) {
    for (let i = 0; i < 22; i++) {
      const s = document.createElement("span");
      s.className = "star";
      s.textContent = i % 3 ? "✦" : "✧";
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 70}%;font-size:${8 + Math.random() * 18}px;animation-delay:${-Math.random() * 4}s`;
      bg.appendChild(s);
    }
  }

  // sparkle cursor trail (mouse only)
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    const colors = ["#ff8ad8", "#8ab8ff", "#b9ff4a", "#c9a8ff", "#ffd36e"];
    let last = 0, live = 0;
    addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - last < 45 || live > 22) return;
      last = now;
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = Math.random() > 0.5 ? "✦" : "✧";
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${colors[(Math.random() * colors.length) | 0]};--dx:${Math.random() * 30 - 15}px`;
      document.body.appendChild(s);
      live++;
      s.addEventListener("animationend", () => { s.remove(); live--; });
    }, { passive: true });
  }

  // clock
  const clock = document.getElementById("clock");
  if (clock) {
    const tick = () => (clock.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    tick();
    setInterval(tick, 15000);
  }

  // your-visits counter (stored in this browser only)
  const v = document.getElementById("visits");
  if (v) {
    let n = Number(store("bbb-visits") || 0);
    try {
      if (!sessionStorage.getItem("bbb-counted")) { n++; store("bbb-visits", n); sessionStorage.setItem("bbb-counted", "1"); }
    } catch {}
    v.textContent = String(Math.max(n, 1)).padStart(5, "0");
  }

  // start menu
  const startBtn = document.getElementById("startBtn");
  const menu = document.getElementById("startMenu");
  if (startBtn && menu) {
    const row = (href, a, label, ext) =>
      `<li><a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${tileHTML(a, "mini")}${esc(label)}${ext ? " ↗" : ""}</a></li>`;
    menu.innerHTML = `
      <div class="sm-head">${esc(S.name)}<small>${esc(S.domain)}</small></div>
      <ul class="sm-list">
        ${row("index.html", { glyph: "⌂", colors: ["#c9fbff", "#19b6c9"] }, "Desktop")}
        ${row("certs.html", { glyph: "★", colors: ["#e6d6ff", "#8a5cff"] }, "Cert Binder")}
        <li><hr></li>
        ${S.links.map((l) => row(l.url, l, l.name, true)).join("")}
        <li><hr></li>
        ${row("mailto:" + S.email, { glyph: "✉", colors: ["#ffe7a8", "#f0a500"] }, "Email me")}
      </ul>`;
    const toggle = (show) => {
      menu.hidden = !show;
      startBtn.setAttribute("aria-expanded", String(show));
      if (show) menu.querySelector("a")?.focus();
    };
    startBtn.addEventListener("click", (e) => { e.stopPropagation(); toggle(menu.hidden); });
    document.addEventListener("click", (e) => { if (!menu.hidden && !menu.contains(e.target)) toggle(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { toggle(false); startBtn.focus(); } });
  }

  // privacy-friendly visit stats: one GoatCounter pixel, no cookies, no third-party script
  const gc = S.analytics && S.analytics.goatcounter;
  if (gc && /^[a-z0-9-]+$/i.test(gc) && !/^(localhost|127\.)/.test(location.hostname) && navigator.doNotTrack !== "1") {
    const q = new URLSearchParams({ p: location.pathname, t: document.title, r: document.referrer, s: `${screen.width},${screen.height},${devicePixelRatio || 1}` });
    new Image().src = `https://${gc}.goatcounter.com/count?${q}`;
  }
})();
