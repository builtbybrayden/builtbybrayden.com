/* cert binder: holographic trading cards that tilt + flip */
(() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const certs = S.certs;

  const palette = {
    appsec: ["#ffc8ee", "#8a7bff"],
    offensive: ["#f0ffb0", "#e0457b"],
    governance: ["#d4f1ff", "#3d6bff"],
    itsm: ["#c9f4ff", "#2f9e8f"],
    security: ["#ffc8ee", "#8a7bff"],
    defensive: ["#c9f4ff", "#2f9e8f"],
    cloud: ["#d4f1ff", "#3d6bff"],
  };
  const grey = ["#e9e7f2", "#9c98b8"];

  // stats + banner
  const earned = certs.filter((c) => c.status !== "in-progress").length;
  $("#stats").innerHTML = `
    <span><b>${earned}</b>collected</span>
    <span class="meter" role="img" aria-label="${earned} of ${certs.length} complete"><i style="width:${certs.length ? (earned / certs.length) * 100 : 0}%"></i></span>
    <span><b>${certs.length - earned}</b>loading…</span>`;
  if (S.certsAreSamples) {
    $("#sampleBanner").innerHTML = `<p class="sample-banner">⚠ these are sample cards — swap in your real certs in assets/config.js</p>`;
  }

  // filters
  const cats = ["all", ...new Set(certs.map((c) => c.category))];
  $("#filters").innerHTML = cats
    .map((c, i) => `<button class="filter" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`)
    .join("");
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    document.querySelectorAll(".filter").forEach((f) => f.setAttribute("aria-pressed", String(f === b)));
    document.querySelectorAll(".card").forEach((card, i) => {
      const show = b.dataset.cat === "all" || card.dataset.cat === b.dataset.cat;
      card.hidden = !show;
      if (show) { card.style.animation = "none"; card.offsetWidth; card.style.animation = ""; }
    });
  });

  // cards
  $("#binder").innerHTML = certs.map((c, i) => {
    const loading = c.status === "in-progress";
    const [a1, a2] = loading ? grey : palette[c.category] || ["#efe9ff", "#8a7bff"];
    const art = c.art || c.name.slice(0, 4).toUpperCase();
    const year = (c.issued || "").slice(0, 4);
    const pct = Number.isFinite(c.progress) ? c.progress : null;
    const proof = c.verify ? { url: c.verify, label: c.verifyLabel || "verify" } : c.verify === false ? null : S.certsVerifyFallback;
    const fmtMonth = (d) => (/^\d{4}-\d{2}$/.test(d || "") ? new Date(d + "-15").toLocaleDateString([], { month: "short", year: "numeric" }) : d || "—");
    return `
    <div class="card r-${esc(c.rarity || "common")}${loading ? " loading" : ""}" data-cat="${esc(c.category)}" style="--i:${i}"
         tabindex="0" role="button" aria-pressed="false" aria-label="${esc(c.name)} from ${esc(c.issuer)}${loading ? ", in progress" : ""}. Press to flip for details.">
      <div class="card-inner">
        <div class="face front">
          <div class="frame">
            <div class="card-top"><span class="rarity">${loading ? "???" : esc(c.rarity || "common")}</span><span>${loading ? "soon" : esc(year)}</span></div>
            <div class="art" style="--a1:${a1};--a2:${a2}">
              <span class="art-stars">✦ ✧ ✦</span>
              <span class="art-text" style="--len:${Math.max(art.length, 3)}">${esc(art)}</span>
              ${loading ? `<div class="dl">${pct === null ? "studying…" : `downloading… ${pct}%`}<div class="dl-bar${pct === null ? " indet" : ""}"><i style="width:${pct === null ? 35 : pct}%"></i></div></div>` : ""}
            </div>
            <h3>${esc(c.name)}</h3>
            <p class="issuer">${esc(c.issuer)}</p>
            <div class="types">${(c.skills || []).slice(0, 2).map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
            <div class="card-foot"><span>No. ${String(i + 1).padStart(3, "0")}</span><span>${esc(c.category)}</span></div>
          </div>
          <span class="foil"></span><span class="glare"></span>
        </div>
        <div class="face back" inert>
          <p class="back-head">CREDENTIAL.DAT</p>
          <dl>
            <dt>name</dt><dd>${esc(c.name)}</dd>
            <dt>issuer</dt><dd>${esc(c.issuer)}</dd>
            <dt>status</dt><dd>${loading ? (pct === null ? "studying now" : `in progress (${pct}%)`) : "earned ✓"}</dd>
            ${loading ? "" : `<dt>issued</dt><dd>${esc(fmtMonth(c.issued))}</dd>`}
            ${c.expires ? `<dt>expires</dt><dd>${esc(fmtMonth(c.expires))}</dd>` : ""}
            ${c.id ? `<dt>id</dt><dd>${esc(c.id)}</dd>` : ""}
          </dl>
          <div>${(c.skills || []).map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
          ${!loading && proof ? `<a class="gel-btn small" href="${esc(proof.url)}" target="_blank" rel="noopener">${esc(proof.label)} ↗</a>` : ""}
          <p class="flip-hint">↺ click to flip back</p>
        </div>
      </div>
    </div>`;
  }).join("");

  document.querySelectorAll(".card").forEach((card) => {
    const back = $(".back", card);
    const flip = () => {
      const on = card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", String(on));
      back.inert = !on;
    };
    card.addEventListener("click", (e) => { if (!e.target.closest("a")) flip(); });
    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a")) { e.preventDefault(); flip(); }
    });
    if (reduce) return;
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--rx", (0.5 - py) * 18 + "deg");
      card.style.setProperty("--ry", (px - 0.5) * 22 + "deg");
      card.style.setProperty("--mx", px * 100 + "%");
      card.style.setProperty("--my", py * 100 + "%");
      card.classList.add("hover");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.classList.remove("hover");
    });
  });
})();
