/* ============================================================================
   ARTHALTER · 2026 ANNUAL REPORT & AGA CEREMONY APP
   Pure Vanilla JS · Offline-Ready · Built-in Visual Studio Editor & data.js Export
   ============================================================================ */

(() => {
  "use strict";

  const STORAGE_KEY = "arthalter_annual_report_2026_v1";
  const DEFAULT_DATA = deepClone(window.ANNUAL_REPORT_DATA || {});

  const state = {
    data: loadSavedData(),
    activeGameAwardIdx: 0,
    activeBookAwardIdx: 0,
    revealedGameAwards: new Set(),
    revealedBookAwards: new Set(),
    gameFilter: "all",
    bookFilter: "all",
    activeCityId: null,
    activeModelIdx: 0,
    activePodcastSeriesIdx: 0,
    podcastPlaying: true,
    soundEnabled: false,
    editorTab: "meta",
    audioCtx: null
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadSavedData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.meta && Array.isArray(parsed.games)) {
          return parsed;
        }
      }
    } catch (_) {}
    return deepClone(DEFAULT_DATA);
  }

  function persistData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
      const status = document.getElementById("editorSaveStatus");
      if (status) status.textContent = "已实时更新并暂存本地 · 可随时导出 data.js 永久保存";
    } catch (_) {}
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==========================================================================
     OPTIONAL CEREMONY SOUND SYNTHESIZER (WEB AUDIO API · MUTED BY DEFAULT)
     ========================================================================== */
  function ensureAudio() {
    if (!state.soundEnabled) return null;
    if (!state.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) state.audioCtx = new AudioContext();
    }
    if (state.audioCtx && state.audioCtx.state === "suspended") {
      state.audioCtx.resume();
    }
    return state.audioCtx;
  }

  function playTone(freq, duration = 0.16, type = "sine", gainVal = 0.06, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playRevealFanfare() {
    // Warm golden major ninth chord arpeggio
    const notes = [392.0, 493.88, 587.33, 739.99, 880.0];
    notes.forEach((n, i) => playTone(n, 0.55, "triangle", 0.055, i * 0.065));
  }

  function playTick() {
    playTone(520, 0.06, "sine", 0.028, 0);
  }

  /* ==========================================================================
     TOAST HELPER
     ========================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ==========================================================================
     AMBIENT CANVAS (FLOATING GOLDEN EMBERS) & CONFETTI BURST
     ========================================================================== */
  function initAmbientCanvas() {
    const canvas = document.getElementById("stageCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0;
    let mouseX = 0.5, mouseY = 0.5;
    const particles = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = Math.min(window.innerHeight, 1400);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      mouseX = e.clientX / Math.max(w, 1);
      mouseY = e.clientY / Math.max(h, 1);
    }, { passive: true });

    const count = Math.min(68, Math.max(28, Math.floor(window.innerWidth / 22)));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.9 + 0.5,
        vy: -(Math.random() * 0.25 + 0.08),
        vx: (Math.random() - 0.5) * 0.14,
        alpha: Math.random() * 0.55 + 0.15,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.22
      });
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, w, h);
      const px = (mouseX - 0.5) * 18;
      const py = (mouseY - 0.5) * 14;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 0.0014 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x + px * p.r * 0.5, p.y + py * p.r * 0.5, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(232, 198, 132, ${(p.alpha * twinkle).toFixed(3)})`
          : `rgba(244, 238, 228, ${(p.alpha * 0.65 * twinkle).toFixed(3)})`;
        ctx.fill();
      }
      if (!reduced) requestAnimationFrame(drawFrame);
    }

    requestAnimationFrame(drawFrame);
  }

  let confettiPieces = [];
  let confettiRunning = false;

  function launchConfetti(originEl) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("confettiCanvas");
    if (!canvas) return;
    canvas.style.display = "block";
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let ox = w * 0.55;
    let oy = h * 0.45;
    if (originEl) {
      const rect = originEl.getBoundingClientRect();
      ox = rect.left + rect.width * 0.5;
      oy = rect.top + rect.height * 0.45;
    }

    const palette = ["#F7E5C0", "#D9B675", "#B88438", "#C63D2F", "#FFFFFF"];
    for (let i = 0; i < 85; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const speed = Math.random() * 9 + 3;
      confettiPieces.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        size: Math.random() * 7 + 3,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 14,
        color: palette[i % palette.length],
        life: 1
      });
    }

    if (confettiRunning) return;
    confettiRunning = true;

    function tick() {
      ctx.clearRect(0, 0, w, h);
      confettiPieces = confettiPieces.filter((p) => p.life > 0.02);
      for (const p of confettiPieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.life -= 0.013;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 0.5, -p.size * 0.28, p.size, p.size * 0.56);
        ctx.restore();
      }
      if (confettiPieces.length > 0) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        canvas.width = 1;
        canvas.height = 1;
        canvas.style.display = "none";
        confettiRunning = false;
      }
    }
    requestAnimationFrame(tick);
  }

  /* ==========================================================================
     3D PERSPECTIVE TILT EFFECT FOR CARDS & TICKET
     ========================================================================== */
  function attachTilt(el, maxDeg = 8) {
    if (!el || el.dataset.tiltBound) return;
    el.dataset.tiltBound = "1";
    el.addEventListener("pointermove", (e) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * maxDeg * 2;
      const ry = (px - 0.5) * maxDeg * 2;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  }

  /* ==========================================================================
     RENDER FUNCTIONS
     ========================================================================== */
  function renderAll() {
    renderMeta();
    renderOverview();
    renderGameAwardsSection();
    renderBookAwardsSection();
    renderTravelSection();
    renderHobbySection();
    renderEpilogueTicket();
    observeReveals();
    attachTilt(document.getElementById("foilTicket"), 10);
  }

  function renderMeta() {
    const m = state.data.meta;
    document.title = `${m.year} 年度巡礼 · ${m.awardShort} 颁奖盛典 | ${m.author}`;
    setText("navBrandTitle", `${m.awardShort} · ${m.year}`);
    setText("navBrandSub", `${m.author.toUpperCase()} ARCHIVE`);
    setText("heroDateLabel", m.dateLabel);
    setText("heroTitle", m.heroTitle);
    setText("heroSubtitle", m.heroSubtitle);
    setText("heroAuthorChip", `@${m.author}`);
    setText("heroQuote", m.heroQuote);
    setText("closingTitle", m.closingTitle);
    setText("closingMessage", m.closingMessage);
    setText("closingSign", m.closingSign);
    setText("ticketHolder", `@${m.author} · 年度封存票根`);
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val ?? "";
  }

  /* --- Overview Metrics & Marquee --- */
  function renderOverview() {
    const d = state.data;
    const grid = document.getElementById("metricsGrid");
    if (grid) {
      const cards = [
        {
          tag: "CLEARED GAMES",
          value: d.games.length,
          unit: "款",
          label: "通关游戏",
          desc: d.games.slice(0, 3).map((g) => g.title).join(" · ") + (d.games.length > 3 ? " 等" : ""),
          href: "#aga-games"
        },
        {
          tag: "FINISHED BOOKS",
          value: d.books.length,
          unit: "部",
          label: "完读书籍",
          desc: d.books.slice(0, 3).map((b) => b.title).join(" · ") + (d.books.length > 3 ? " 等" : ""),
          href: "#aga-books"
        },
        {
          tag: "CITIES VISITED",
          value: d.cities.length,
          unit: "座",
          label: "行走城市",
          desc: d.cities.map((c) => c.name).join(" ⇄ "),
          href: "#travel"
        },
        {
          tag: "MECHA KITS",
          value: d.hobby.models.length,
          unit: "台",
          label: "竣工国模",
          desc: d.hobby.models.map((m) => m.name).join(" & ") + " · 黑听小约翰",
          href: "#hobby"
        }
      ];

      grid.innerHTML = cards
        .map(
          (c) => `
          <a href="${c.href}" class="metric-card reveal-up">
            <div class="metric-top">
              <span class="metric-tag">${esc(c.tag)}</span>
              <span class="metric-tag">→</span>
            </div>
            <div class="metric-value"><span class="count-num" data-target="${c.value}">0</span><small style="font-size:0.46em;margin-left:4px;font-family:var(--font-serif)">${esc(c.unit)}</small></div>
            <div class="metric-label">${esc(c.label)}</div>
            <p class="metric-desc">${esc(c.desc)}</p>
          </a>`
        )
        .join("");
    }

    const keywords = (d.meta.keywords && d.meta.keywords.length ? d.meta.keywords : ["2026"]).slice();
    const row1 = [...keywords, ...keywords];
    const row2 = [...keywords.slice().reverse(), ...keywords.slice().reverse()];
    const t1 = document.getElementById("marqueeTrack1");
    const t2 = document.getElementById("marqueeTrack2");
    if (t1) t1.innerHTML = row1.map((k) => `<span class="marquee-chip">${esc(k)}</span>`).join("");
    if (t2) t2.innerHTML = row2.map((k) => `<span class="marquee-chip">${esc(k)}</span>`).join("");
  }

  /* --- AGA Ceremonies (Shared Logic for Games & Books) --- */
  function getAwardsForWork(workId, awardsList) {
    return awardsList.filter((a) => a.winnerId === workId).map((a) => a.category);
  }

  function renderGameAwardsSection() {
    const awards = state.data.gameAwards || [];
    const items = state.data.games || [];
    if (state.activeGameAwardIdx >= awards.length) state.activeGameAwardIdx = Math.max(0, awards.length - 1);

    setText("gameCountLabel", items.length);

    renderAwardTabs({
      containerId: "gameAwardTabs",
      awards,
      activeIdx: state.activeGameAwardIdx,
      revealedSet: state.revealedGameAwards,
      onSelect: (idx) => {
        state.activeGameAwardIdx = idx;
        playTick();
        renderGameAwardsSection();
      }
    });

    renderCeremonyStage({
      type: "game",
      stageId: "gameCeremonyStage",
      backdropId: "gameStageBackdrop",
      awards,
      items,
      activeIdx: state.activeGameAwardIdx,
      revealedSet: state.revealedGameAwards,
      onReveal: (awardId, originEl) => {
        state.revealedGameAwards.add(awardId);
        playRevealFanfare();
        launchConfetti(originEl);
        renderGameAwardsSection();
        renderEpilogueTicket();
      },
      onNext: () => {
        state.activeGameAwardIdx = (state.activeGameAwardIdx + 1) % Math.max(1, awards.length);
        playTick();
        renderGameAwardsSection();
      }
    });

    renderPosterGrid({
      type: "game",
      gridId: "gamesPosterGrid",
      items,
      awards,
      filter: state.gameFilter
    });
    observeReveals();
  }

  function renderBookAwardsSection() {
    const awards = state.data.bookAwards || [];
    const items = state.data.books || [];
    if (state.activeBookAwardIdx >= awards.length) state.activeBookAwardIdx = Math.max(0, awards.length - 1);

    setText("bookCountLabel", items.length);

    renderAwardTabs({
      containerId: "bookAwardTabs",
      awards,
      activeIdx: state.activeBookAwardIdx,
      revealedSet: state.revealedBookAwards,
      onSelect: (idx) => {
        state.activeBookAwardIdx = idx;
        playTick();
        renderBookAwardsSection();
      }
    });

    renderCeremonyStage({
      type: "book",
      stageId: "bookCeremonyStage",
      backdropId: "bookStageBackdrop",
      awards,
      items,
      activeIdx: state.activeBookAwardIdx,
      revealedSet: state.revealedBookAwards,
      onReveal: (awardId, originEl) => {
        state.revealedBookAwards.add(awardId);
        playRevealFanfare();
        launchConfetti(originEl);
        renderBookAwardsSection();
        renderEpilogueTicket();
      },
      onNext: () => {
        state.activeBookAwardIdx = (state.activeBookAwardIdx + 1) % Math.max(1, awards.length);
        playTick();
        renderBookAwardsSection();
      }
    });

    renderPosterGrid({
      type: "book",
      gridId: "booksPosterGrid",
      items,
      awards,
      filter: state.bookFilter
    });
    observeReveals();
  }

  function renderAwardTabs({ containerId, awards, activeIdx, revealedSet, onSelect }) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = awards
      .map(
        (a, i) => `
        <button type="button"
                role="tab"
                aria-selected="${i === activeIdx}"
                class="award-tab ${i === activeIdx ? "active" : ""} ${revealedSet.has(a.id) ? "revealed" : ""}"
                data-idx="${i}">
          <span class="tab-dot"></span>
          <span>${esc(a.category)}</span>
        </button>`
      )
      .join("");

    el.querySelectorAll(".award-tab").forEach((btn) => {
      btn.addEventListener("click", () => onSelect(Number(btn.dataset.idx)));
    });
  }

  function renderCeremonyStage({ type, stageId, backdropId, awards, items, activeIdx, revealedSet, onReveal, onNext }) {
    const stage = document.getElementById(stageId);
    const backdrop = document.getElementById(backdropId);
    if (!stage) return;

    const award = awards[activeIdx];
    if (!award) {
      stage.innerHTML = `<div style="padding:48px;text-align:center;color:var(--ink-dim)">暂无奖项，可在编辑器中添加。</div>`;
      return;
    }

    const winner = items.find((x) => x.id === award.winnerId) || items[0];
    const isRevealed = revealedSet.has(award.id);
    const nominees = (award.nomineeIds && award.nomineeIds.length ? award.nomineeIds : items.map((x) => x.id))
      .map((id) => items.find((x) => x.id === id))
      .filter(Boolean);

    const bgUrl = winner ? (winner.hero || winner.cover) : "";
    if (backdrop && bgUrl) {
      backdrop.style.backgroundImage = `url('${bgUrl}')`;
      backdrop.style.opacity = isRevealed ? "0.22" : "0.09";
    }

    const shortAward = state.data.meta.awardShort || "AGA";

    stage.innerHTML = `
      ${isRevealed && bgUrl ? `<div class="stage-hero-tint" style="background-image:url('${esc(bgUrl)}')"></div>` : ""}
      <div class="stage-grid">
        <div class="stage-copy">
          <div class="stage-kicker">
            <span class="aga-seal-mini">${esc(shortAward)} ${esc(state.data.meta.year)}</span>
            <span>AWARD ${String(activeIdx + 1).padStart(2, "0")} / ${String(awards.length).padStart(2, "0")}</span>
          </div>
          <h3 class="stage-award-title">${esc(award.category)}</h3>
          <div class="stage-award-en">${esc(award.english || "")}</div>

          <div class="stage-nominees-label">本届提名作品 · NOMINEES</div>
          <div class="stage-nominees">
            ${nominees
              .map(
                (n) => `
                <button type="button" class="nominee-chip ${isRevealed && winner && n.id === winner.id ? "is-winner" : ""}" data-open-id="${esc(n.id)}">
                  ${isRevealed && winner && n.id === winner.id ? "★ " : ""}${esc(n.title)}
                </button>`
              )
              .join("")}
          </div>

          <blockquote class="stage-citation ${isRevealed ? "" : "is-sealed"}">
            ${
              isRevealed
                ? `“${esc(award.citation)}”`
                : "获奖信封已由 @arthalter 封蜡。点击下方按钮或右侧金色信封，现场揭晓本届最终归属。"
            }
          </blockquote>

          <div class="stage-actions">
            ${
              isRevealed
                ? `
                  <button type="button" class="cta-primary" data-inspect-winner>
                    <span>查看获奖作品档案</span>
                  </button>
                  <button type="button" class="cta-secondary" data-next-award>
                    <span>下一奖项 →</span>
                  </button>
                `
                : `
                  <button type="button" class="cta-primary" data-reveal-btn>
                    <span>拆封揭晓获奖作品</span>
                  </button>
                  <button type="button" class="cta-secondary" data-next-award>
                    <span>切换奖项 →</span>
                  </button>
                `
            }
          </div>
        </div>

        <div class="stage-visual">
          ${
            isRevealed && winner
              ? `
                <div class="winner-spotlight">
                  <div class="winner-frame ${type === "book" ? "is-book-frame" : ""}" data-inspect-winner>
                    <img src="${esc(winner.cover)}" alt="${esc(winner.title)}" />
                    <span class="winner-ribbon">★ ${esc(shortAward)} WINNER</span>
                    <div class="winner-caption-bar">
                      <strong>${esc(winner.title)}</strong>
                      <span>${esc(type === "game" ? winner.studio : winner.author)} · ${esc(winner.rating)} / 10</span>
                    </div>
                  </div>
                </div>
              `
              : `
                <button type="button" class="envelope-card" data-reveal-btn aria-label="拆封揭晓 ${esc(award.category)}">
                  <div class="wax-seal">${esc(shortAward)}</div>
                  <h4>待揭晓信封</h4>
                  <p>点击拆封，揭晓<br/>「${esc(award.category)}」</p>
                </button>
              `
          }
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-reveal-btn]").forEach((btn) => {
      btn.addEventListener("click", () => onReveal(award.id, stage.querySelector(".stage-visual")));
    });

    stage.querySelectorAll("[data-next-award]").forEach((btn) => {
      btn.addEventListener("click", onNext);
    });

    stage.querySelectorAll("[data-inspect-winner]").forEach((el) => {
      el.addEventListener("click", () => {
        if (winner) openDetailModal(type, winner.id);
      });
    });

    stage.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openDetailModal(type, btn.dataset.openId));
    });
  }

  function renderPosterGrid({ type, gridId, items, awards, filter }) {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    const list = items.filter((item) => {
      if (filter === "winners") {
        return getAwardsForWork(item.id, awards).length > 0;
      }
      return true;
    });

    grid.innerHTML = list
      .map((item) => {
        const won = getAwardsForWork(item.id, awards);
        return `
          <article class="poster-card reveal-up" data-id="${esc(item.id)}" tabindex="0" role="button" aria-label="查看 ${esc(item.title)} 详情">
            <div class="tilt-glare" aria-hidden="true"></div>
            <div class="poster-media ${type === "book" ? "is-book-frame" : ""}">
              <img src="${esc(item.cover)}" alt="${esc(item.title)}" loading="lazy" />
              <div class="poster-badges">
                ${won.length ? `<span class="award-badge-pill">★ ${esc(won[0])}</span>` : `<span></span>`}
                <span class="rating-pill">${esc(item.rating || "9.0")}</span>
              </div>
            </div>
            <div class="poster-body">
              <div class="poster-meta">${esc(item.genre)}</div>
              <h4 class="poster-title">${esc(item.title)}</h4>
              <div class="poster-sub">${esc(type === "game" ? `${item.subtitle || ""} · ${item.studio}` : `${item.author} · ${item.platform}`)}</div>
              <p class="poster-highlight">${esc(item.highlight)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".poster-card").forEach((card) => {
      attachTilt(card, 7);
      const open = () => openDetailModal(type, card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
  }

  /* --- Travel Footprints (Suzhou & Jingzhou) --- */
  function renderTravelSection() {
    const cities = state.data.cities || [];
    const svgStage = document.getElementById("routeSvgStage");
    const summaryEl = document.getElementById("routeSummaryText");
    if (summaryEl) {
      summaryEl.textContent = cities.map((c) => c.name).join(" ⇄ ") + " · 双城坐标连线";
    }

    if (svgStage) {
      const pts = cities.map((c) => ({
        ...c,
        x: (Number(c.mapX) || 50) * 10,
        y: (Number(c.mapY) || 50) * 2.4
      }));

      let arcs = "";
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const mx = (a.x + b.x) / 2;
        const my = Math.min(a.y, b.y) - 62;
        arcs += `
          <path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" fill="none" stroke="rgba(217,182,117,0.22)" stroke-width="4" />
          <path class="route-arc-path" d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" fill="none" stroke="#F3DFBA" stroke-width="2" />
        `;
      }

      svgStage.innerHTML = `
        <svg viewBox="0 0 1000 240" role="img" aria-label="2026 双城足迹路线图">
          <defs>
            <linearGradient id="riverGrad" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="rgba(90,154,137,0.05)" />
              <stop offset="35%" stop-color="rgba(90,154,137,0.34)" />
              <stop offset="75%" stop-color="rgba(90,154,137,0.42)" />
              <stop offset="100%" stop-color="rgba(90,154,137,0.06)" />
            </linearGradient>
          </defs>
          <!-- Subtle latitude/longitude grid -->
          <g stroke="rgba(255,255,255,0.05)" stroke-width="1">
            <line x1="0" y1="60" x2="1000" y2="60" />
            <line x1="0" y1="120" x2="1000" y2="120" />
            <line x1="0" y1="180" x2="1000" y2="180" />
            <line x1="200" y1="0" x2="200" y2="240" />
            <line x1="400" y1="0" x2="400" y2="240" />
            <line x1="600" y1="0" x2="600" y2="240" />
            <line x1="800" y1="0" x2="800" y2="240" />
          </g>
          <!-- Stylized Yangtze River Ribbon -->
          <path d="M 40 165 C 180 120, 260 152, 390 132 C 520 112, 640 136, 785 108 C 865 94, 920 105, 975 96"
                fill="none" stroke="url(#riverGrad)" stroke-width="12" stroke-linecap="round" />
          <text x="515" y="154" fill="rgba(160,210,196,0.45)" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="4" text-anchor="middle">YANGTZE RIVER CORRIDOR · 长江水脉</text>
          ${arcs}
          ${pts
            .map(
              (p) => `
              <g class="city-pin-group" data-city-focus="${esc(p.id)}">
                <circle class="city-pin-pulse" cx="${p.x}" cy="${p.y}" r="11" fill="none" stroke="#D9B675" stroke-width="1.5" />
                <circle cx="${p.x}" cy="${p.y}" r="7" fill="#D9B675" stroke="#090A0E" stroke-width="2.5" />
                <text x="${p.x}" y="${p.y - 18}" text-anchor="middle" fill="#F5E2BD" font-family="Noto Serif SC, serif" font-size="17" font-weight="700">${esc(p.name)}</text>
                <text x="${p.x}" y="${p.y + 25}" text-anchor="middle" fill="#8FB8AC" font-family="JetBrains Mono, monospace" font-size="10.5">${esc(p.coords)}</text>
              </g>
            `
            )
            .join("")}
        </svg>
      `;

      svgStage.querySelectorAll("[data-city-focus]").forEach((pin) => {
        pin.addEventListener("click", () => {
          state.activeCityId = pin.dataset.cityFocus;
          playTick();
          const target = document.getElementById(`city-card-${state.activeCityId}`);
          document.querySelectorAll(".city-card").forEach((c) => c.classList.remove("is-focused"));
          if (target) {
            target.classList.add("is-focused");
            target.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
      });
    }

    const showcase = document.getElementById("citiesShowcase");
    if (showcase) {
      showcase.innerHTML = cities
        .map(
          (c) => `
          <article class="city-card reveal-up" id="city-card-${esc(c.id)}">
            <div class="city-photo-wrap">
              <img src="${esc(c.photo)}" alt="${esc(c.name)}" loading="lazy" />
              <div class="city-stamp" aria-hidden="true">
                <strong>${esc(c.name)}</strong>
                <span>2026</span>
              </div>
            </div>
            <div class="city-info">
              <div class="city-coords">${esc(c.province)} · ${esc(c.coords)}</div>
              <div class="city-title-row">
                <h3>${esc(c.name)}</h3>
                <span>${esc(c.english)}</span>
              </div>
              <p class="city-tagline">${esc(c.tagline)}</p>
              <p class="city-note">${esc(c.note)}</p>
              <div class="city-highlights">
                ${(c.highlights || []).map((h) => `<span>${esc(h)}</span>`).join("")}
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }
    observeReveals();
  }

  /* --- Hobby: Mecha Hangar × Xiaoyuehan Cassette Deck --- */
  function renderHobbySection() {
    const hobby = state.data.hobby;
    setText("hobbySectionTitle", hobby.sectionTitle);
    setText("hobbySectionSubtitle", hobby.sectionSubtitle);

    const models = hobby.models || [];
    if (state.activeModelIdx >= models.length) state.activeModelIdx = Math.max(0, models.length - 1);

    const switcher = document.getElementById("hangarSwitcher");
    if (switcher) {
      switcher.innerHTML = models
        .map(
          (m, i) => `
          <button type="button" role="tab" aria-selected="${i === state.activeModelIdx}" class="hangar-tab ${i === state.activeModelIdx ? "active" : ""}" data-model-idx="${i}">
            UNIT 0${i + 1} · ${esc(m.name)}
          </button>`
        )
        .join("");

      switcher.querySelectorAll(".hangar-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeModelIdx = Number(btn.dataset.modelIdx);
          playTick();
          renderHobbySection();
        });
      });
    }

    const stage = document.getElementById("hangarStage");
    const activeModel = models[state.activeModelIdx];
    if (stage && activeModel) {
      stage.innerHTML = `
        <div class="hangar-visual">
          <div class="hud-corner hud-tl"></div>
          <div class="hud-corner hud-tr"></div>
          <div class="hud-corner hud-bl"></div>
          <div class="hud-corner hud-br"></div>
          <img src="${esc(activeModel.photo)}" alt="${esc(activeModel.name)}" />
          <div class="hangar-unit-badge">UNIT 0${state.activeModelIdx + 1} // ${esc(activeModel.english || activeModel.name)} · COMPLETED</div>
        </div>
        <div class="hangar-specs">
          <div class="hangar-brand">${esc(activeModel.brand)}</div>
          <h3 class="hangar-name">${esc(activeModel.name)}</h3>
          <div class="hangar-scale">${esc(activeModel.scale)}</div>
          <div class="spec-list">
            ${(activeModel.specs || [])
              .map(
                (s) => `
                <div class="spec-row">
                  <span>${esc(s.label)}</span>
                  <strong>${esc(s.value)}</strong>
                </div>`
              )
              .join("")}
          </div>
          <p class="hangar-note">${esc(activeModel.note)}</p>
        </div>
      `;
    }

    // Podcast Deck
    const pod = hobby.podcast;
    const deck = document.getElementById("podcastDeck");
    if (deck && pod) {
      const series = pod.series || [];
      if (state.activePodcastSeriesIdx >= series.length) state.activePodcastSeriesIdx = 0;
      const curSeries = series[state.activePodcastSeriesIdx] || { name: "黑听循环中", tag: "RADIO" };

      deck.classList.toggle("is-paused", !state.podcastPlaying);

      const barsHtml = Array.from({ length: 20 }, (_, i) => {
        const dur = (0.45 + ((i * 19) % 7) * 0.1).toFixed(2);
        const delay = (((i * 13) % 10) * 0.07).toFixed(2);
        const peak = 12 + ((i * 17) % 16);
        return `<span style="--dur:${dur}s;--delay:${delay}s;--peak:${peak}px"></span>`;
      }).join("");

      deck.innerHTML = `
        <div class="cassette-body">
          <div class="cassette-label">
            <div class="cassette-label-top">
              <div class="cassette-creator">
                <img class="cassette-avatar" src="${esc(pod.avatar)}" alt="${esc(pod.creator)}" />
                <div>
                  <strong>${esc(pod.creator)}</strong>
                  <span>${esc(pod.subtitle)}</span>
                </div>
              </div>
              <span class="side-badge">SIDE A · 90</span>
            </div>
            <div class="cassette-window">
              <div class="reel" aria-hidden="true"></div>
              <div class="eq-bars" aria-hidden="true">${barsHtml}</div>
              <div class="reel" aria-hidden="true"></div>
            </div>
          </div>
          <div class="cassette-controls">
            <button type="button" class="deck-play-btn" id="toggleCassetteBtn">
              ${state.podcastPlaying ? "❚❚ 暂停黑听动画" : "▶ 继续黑听模式"}
            </button>
            <div class="deck-now-playing">
              NOW PLAYING · <strong>${esc(curSeries.name)}</strong>
            </div>
          </div>
        </div>

        <div class="podcast-copy">
          <div class="section-kicker" style="margin-bottom:6px">WORKBENCH AUDIO COMPANION</div>
          <h3>${esc(pod.title)}</h3>
          <p class="podcast-quote">${esc(pod.quote)}</p>
          <div class="series-list">
            ${series
              .map(
                (s, i) => `
                <button type="button" class="series-item ${i === state.activePodcastSeriesIdx ? "active" : ""}" data-series-idx="${i}">
                  <div class="series-item-head">
                    <strong>${i === state.activePodcastSeriesIdx ? "♪ " : ""}${esc(s.name)}</strong>
                    <span>${esc(s.tag)}</span>
                  </div>
                  <p>${esc(s.desc)}</p>
                </button>`
              )
              .join("")}
          </div>
          <p class="podcast-note">${esc(pod.note)}</p>
        </div>
      `;

      const playBtn = document.getElementById("toggleCassetteBtn");
      if (playBtn) {
        playBtn.addEventListener("click", () => {
          state.podcastPlaying = !state.podcastPlaying;
          playTick();
          renderHobbySection();
        });
      }

      deck.querySelectorAll("[data-series-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activePodcastSeriesIdx = Number(btn.dataset.seriesIdx);
          state.podcastPlaying = true;
          playTick();
          renderHobbySection();
        });
      });
    }
  }

  /* --- Epilogue Collectible Foil Ticket --- */
  function renderEpilogueTicket() {
    const d = state.data;
    const summary = document.getElementById("ticketSummary");
    if (!summary) return;

    const gotyAward = d.gameAwards[0];
    const goty = gotyAward ? d.games.find((g) => g.id === gotyAward.winnerId) : d.games[0];
    const botyAward = d.bookAwards[0];
    const boty = botyAward ? d.books.find((b) => b.id === botyAward.winnerId) : d.books[0];

    summary.innerHTML = `
      <div>
        <dt>AGA 年度游戏</dt>
        <dd>${esc(goty ? goty.title : "—")}</dd>
      </div>
      <div>
        <dt>AGA 年度读物</dt>
        <dd>${esc(boty ? boty.title : "—")}</dd>
      </div>
      <div>
        <dt>双城足迹</dt>
        <dd>${esc(d.cities.map((c) => c.name).join(" · "))}</dd>
      </div>
      <div>
        <dt>竣工机甲</dt>
        <dd>${esc(d.hobby.models.map((m) => m.name).join(" & "))}</dd>
      </div>
      <div>
        <dt>通关 / 完读</dt>
        <dd>${d.games.length} 款游戏 · ${d.books.length} 本书</dd>
      </div>
      <div>
        <dt>黑听电台</dt>
        <dd>${esc(d.hobby.podcast.creator)}</dd>
      </div>
    `;
  }

  /* ==========================================================================
     CINEMATIC DETAIL MODAL (GAME / BOOK)
     ========================================================================== */
  function openDetailModal(type, id) {
    const modal = document.getElementById("detailModal");
    const bg = document.getElementById("detailModalBg");
    const content = document.getElementById("detailModalContent");
    if (!modal || !content) return;

    const list = type === "game" ? state.data.games : state.data.books;
    const awards = type === "game" ? state.data.gameAwards : state.data.bookAwards;
    const item = list.find((x) => x.id === id);
    if (!item) return;

    const won = getAwardsForWork(item.id, awards);
    bg.style.backgroundImage = `url('${item.hero || item.cover}')`;

    content.innerHTML = `
      <div class="modal-cover ${type === "book" ? "is-book-frame" : ""}">
        <img src="${esc(item.cover)}" alt="${esc(item.title)}" />
      </div>
      <div class="modal-info">
        <div class="modal-kicker">${type === "game" ? "AGA 2026 GAME ARCHIVE" : "AGA 2026 BOOK ARCHIVE"} · ★ ${esc(item.rating || "9.0")}</div>
        <h3>${esc(item.title)}</h3>
        <div class="modal-sub">${esc(type === "game" ? `${item.subtitle || ""} · ${item.studio} · ${item.platform}` : `${item.author} · ${item.platform}`)}</div>
        ${
          won.length
            ? `<div class="modal-awards">${won.map((w) => `<span class="award-badge-pill">★ ${esc(w)}</span>`).join("")}</div>`
            : ""
        }
        <p class="modal-highlight">${esc(item.highlight)}</p>
        <p class="modal-review">${esc(item.review)}</p>
        <div class="modal-tags">
          ${(item.tags || []).map((t) => `<span>#${esc(t)}</span>`).join("")}
        </div>
        <button type="button" class="ghost-gold-btn" id="modalEditThisBtn">在编辑器中修改此条</button>
      </div>
    `;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    playTick();

    const editBtn = document.getElementById("modalEditThisBtn");
    if (editBtn) {
      editBtn.addEventListener("click", () => {
        closeDetailModal();
        openEditor(type === "game" ? "games" : "books");
      });
    }
  }

  function closeDetailModal() {
    const modal = document.getElementById("detailModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ==========================================================================
     BUILT-IN VISUAL CONTENT STUDIO EDITOR
     ========================================================================== */
  function openEditor(tabName) {
    if (tabName) state.editorTab = tabName;
    const drawer = document.getElementById("editorDrawer");
    const backdrop = document.getElementById("editorBackdrop");
    if (!drawer || !backdrop) return;
    backdrop.hidden = false;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    renderEditorTabs();
    renderEditorBody();
  }

  function closeEditor() {
    const drawer = document.getElementById("editorDrawer");
    const backdrop = document.getElementById("editorBackdrop");
    if (!drawer || !backdrop) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
  }

  function renderEditorTabs() {
    document.querySelectorAll("#editorTabs .ed-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.editorTab);
    });
  }

  function readFileAsDataUrl(file, cb) {
    const reader = new FileReader();
    reader.onload = () => cb(reader.result);
    reader.readAsDataURL(file);
  }

  function renderEditorBody() {
    const body = document.getElementById("editorBody");
    if (!body) return;
    const d = state.data;
    const tab = state.editorTab;

    if (tab === "meta") {
      const m = d.meta;
      body.innerHTML = `
        <div class="ed-card">
          <div class="ed-card-head"><strong>基础信息与封面文案</strong></div>
          <div class="ed-row-2">
            <div class="ed-field"><label>网名 / 作者</label><input data-bind="meta.author" value="${esc(m.author)}" /></div>
            <div class="ed-field"><label>奖项简称（如 AGA）</label><input data-bind="meta.awardShort" value="${esc(m.awardShort)}" /></div>
          </div>
          <div class="ed-row-2">
            <div class="ed-field"><label>年份</label><input data-bind="meta.year" value="${esc(m.year)}" /></div>
            <div class="ed-field"><label>日期标签</label><input data-bind="meta.dateLabel" value="${esc(m.dateLabel)}" /></div>
          </div>
          <div class="ed-field"><label>首屏大标题</label><input data-bind="meta.heroTitle" value="${esc(m.heroTitle)}" /></div>
          <div class="ed-field"><label>首屏副标题</label><textarea data-bind="meta.heroSubtitle">${esc(m.heroSubtitle)}</textarea></div>
          <div class="ed-field"><label>首屏卷首语</label><textarea data-bind="meta.heroQuote">${esc(m.heroQuote)}</textarea></div>
          <div class="ed-field"><label>滚动关键词（用中文或英文逗号分隔）</label><input id="edKeywordsInput" value="${esc((m.keywords || []).join("，"))}" /></div>
        </div>
        <div class="ed-card">
          <div class="ed-card-head"><strong>岁末尾声寄语</strong></div>
          <div class="ed-field"><label>尾声标题</label><input data-bind="meta.closingTitle" value="${esc(m.closingTitle)}" /></div>
          <div class="ed-field"><label>尾声正文</label><textarea data-bind="meta.closingMessage">${esc(m.closingMessage)}</textarea></div>
          <div class="ed-field"><label>落款</label><input data-bind="meta.closingSign" value="${esc(m.closingSign)}" /></div>
        </div>
      `;

      body.querySelectorAll("[data-bind]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const [, key] = inp.dataset.bind.split(".");
          d.meta[key] = inp.value;
          persistData();
          renderAll();
        });
      });

      const kwInp = document.getElementById("edKeywordsInput");
      if (kwInp) {
        kwInp.addEventListener("input", () => {
          d.meta.keywords = kwInp.value.split(/[,，]/).map((s) => s.trim()).filter(Boolean);
          persistData();
          renderOverview();
        });
      }
      return;
    }

    if (tab === "games" || tab === "books") {
      const isGame = tab === "games";
      const list = isGame ? d.games : d.books;
      body.innerHTML =
        list
          .map(
            (item, idx) => `
          <div class="ed-card" data-item-idx="${idx}">
            <div class="ed-card-head">
              <strong>#${idx + 1} · ${esc(item.title)}</strong>
              <button type="button" class="ed-danger-btn" data-del-idx="${idx}">删除</button>
            </div>
            <div class="ed-row-2">
              <div class="ed-field"><label>名称</label><input data-field="title" value="${esc(item.title)}" /></div>
              <div class="ed-field"><label>${isGame ? "英文/副标题" : "作者"}</label><input data-field="${isGame ? "subtitle" : "author"}" value="${esc(isGame ? item.subtitle : item.author)}" /></div>
            </div>
            <div class="ed-row-2">
              <div class="ed-field"><label>${isGame ? "开发商" : "平台"}</label><input data-field="${isGame ? "studio" : "platform"}" value="${esc(isGame ? item.studio : item.platform)}" /></div>
              <div class="ed-field"><label>个人评分</label><input data-field="rating" value="${esc(item.rating)}" /></div>
            </div>
            <div class="ed-field"><label>类型标签</label><input data-field="genre" value="${esc(item.genre)}" /></div>
            <div class="ed-field">
              <label>封面图片（路径 / 网址 / 本地上传）</label>
              <div class="ed-img-row">
                <input type="text" data-field="cover" value="${esc(item.cover)}" />
                <label class="ed-upload-label">选图<input type="file" accept="image/*" data-upload-field="cover" /></label>
              </div>
            </div>
            <div class="ed-field"><label>一句话亮点</label><input data-field="highlight" value="${esc(item.highlight)}" /></div>
            <div class="ed-field"><label>详细评语</label><textarea data-field="review">${esc(item.review)}</textarea></div>
            <div class="ed-field"><label>标签（逗号分隔）</label><input data-tags="1" value="${esc((item.tags || []).join("，"))}" /></div>
          </div>`
          )
          .join("") +
        `<button type="button" class="ed-add-btn" id="edAddWorkBtn">+ 新增${isGame ? "通关游戏" : "已读书籍"}</button>`;

      body.querySelectorAll(".ed-card").forEach((card) => {
        const idx = Number(card.dataset.itemIdx);
        card.querySelectorAll("[data-field]").forEach((inp) => {
          inp.addEventListener("input", () => {
            list[idx][inp.dataset.field] = inp.value;
            persistData();
            renderAll();
          });
        });
        card.querySelectorAll("[data-tags]").forEach((inp) => {
          inp.addEventListener("input", () => {
            list[idx].tags = inp.value.split(/[,，]/).map((s) => s.trim()).filter(Boolean);
            persistData();
            renderAll();
          });
        });
        card.querySelectorAll("[data-upload-field]").forEach((fileInp) => {
          fileInp.addEventListener("change", () => {
            const f = fileInp.files && fileInp.files[0];
            if (!f) return;
            readFileAsDataUrl(f, (url) => {
              list[idx][fileInp.dataset.uploadField] = url;
              persistData();
              renderAll();
              renderEditorBody();
              showToast("已替换封面图片");
            });
          });
        });
      });

      body.querySelectorAll("[data-del-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          list.splice(Number(btn.dataset.delIdx), 1);
          persistData();
          renderAll();
          renderEditorBody();
        });
      });

      const addBtn = document.getElementById("edAddWorkBtn");
      if (addBtn) {
        addBtn.addEventListener("click", () => {
          const nid = (isGame ? "game_" : "book_") + Date.now();
          if (isGame) {
            list.push({
              id: nid,
              title: "新通关游戏",
              subtitle: "New Game",
              studio: "工作室",
              genre: "动作 · 冒险",
              platform: "PC / Steam",
              cover: list[0]?.cover || "",
              hero: list[0]?.hero || "",
              rating: "9.0",
              highlight: "写一句让你记住这款游戏的话。",
              review: "写下你的通关体验…",
              tags: ["2026通关"]
            });
          } else {
            list.push({
              id: nid,
              title: "新完读书籍",
              author: "作者名",
              genre: "小说",
              platform: "起点 / 纸书",
              cover: list[0]?.cover || "",
              rating: "9.0",
              highlight: "写一句本书最打动你的地方。",
              review: "写下你的读后感…",
              tags: ["2026书单"]
            });
          }
          persistData();
          renderAll();
          renderEditorBody();
          showToast("已新增条目，可在最下方编辑");
        });
      }
      return;
    }

    if (tab === "gameAwards" || tab === "bookAwards") {
      const isGame = tab === "gameAwards";
      const awards = isGame ? d.gameAwards : d.bookAwards;
      const pool = isGame ? d.games : d.books;

      body.innerHTML =
        awards
          .map(
            (aw, idx) => `
          <div class="ed-card" data-aw-idx="${idx}">
            <div class="ed-card-head">
              <strong>奖项 #${idx + 1} · ${esc(aw.category)}</strong>
              <button type="button" class="ed-danger-btn" data-del-aw="${idx}">删除</button>
            </div>
            <div class="ed-row-2">
              <div class="ed-field"><label>奖项中文名</label><input data-field="category" value="${esc(aw.category)}" /></div>
              <div class="ed-field"><label>英文副标</label><input data-field="english" value="${esc(aw.english)}" /></div>
            </div>
            <div class="ed-field">
              <label>获奖作品（实时更改 AGA 得主）</label>
              <select data-field="winnerId">
                ${pool.map((p) => `<option value="${esc(p.id)}" ${p.id === aw.winnerId ? "selected" : ""}>${esc(p.title)}</option>`).join("")}
              </select>
            </div>
            <div class="ed-field"><label>颁奖词</label><textarea data-field="citation">${esc(aw.citation)}</textarea></div>
          </div>`
          )
          .join("") +
        `<button type="button" class="ed-add-btn" id="edAddAwardBtn">+ 新增 AGA ${isGame ? "游戏" : "文学"}奖项</button>`;

      body.querySelectorAll(".ed-card").forEach((card) => {
        const idx = Number(card.dataset.awIdx);
        card.querySelectorAll("[data-field]").forEach((inp) => {
          const ev = inp.tagName === "SELECT" ? "change" : "input";
          inp.addEventListener(ev, () => {
            awards[idx][inp.dataset.field] = inp.value;
            persistData();
            renderAll();
          });
        });
      });

      body.querySelectorAll("[data-del-aw]").forEach((btn) => {
        btn.addEventListener("click", () => {
          awards.splice(Number(btn.dataset.delAw), 1);
          persistData();
          renderAll();
          renderEditorBody();
        });
      });

      const addAw = document.getElementById("edAddAwardBtn");
      if (addAw) {
        addAw.addEventListener("click", () => {
          awards.push({
            id: "aga_" + Date.now(),
            category: "自定义特别奖",
            english: "SPECIAL HONOR",
            winnerId: pool[0]?.id || "",
            nomineeIds: pool.map((p) => p.id),
            citation: "在这里写下颁发此项大奖的理由。"
          });
          persistData();
          renderAll();
          renderEditorBody();
        });
      }
      return;
    }

    if (tab === "cities") {
      const cities = d.cities;
      body.innerHTML =
        cities
          .map(
            (c, idx) => `
          <div class="ed-card" data-city-idx="${idx}">
            <div class="ed-card-head">
              <strong>城市 #${idx + 1} · ${esc(c.name)}</strong>
              <button type="button" class="ed-danger-btn" data-del-city="${idx}">删除</button>
            </div>
            <div class="ed-row-2">
              <div class="ed-field"><label>城市名</label><input data-field="name" value="${esc(c.name)}" /></div>
              <div class="ed-field"><label>英文名</label><input data-field="english" value="${esc(c.english)}" /></div>
            </div>
            <div class="ed-row-2">
              <div class="ed-field"><label>省/别称</label><input data-field="province" value="${esc(c.province)}" /></div>
              <div class="ed-field"><label>经纬度文本</label><input data-field="coords" value="${esc(c.coords)}" /></div>
            </div>
            <div class="ed-field">
              <label>城市风景照（路径 / 网址 / 本地上传）</label>
              <div class="ed-img-row">
                <input type="text" data-field="photo" value="${esc(c.photo)}" />
                <label class="ed-upload-label">选图<input type="file" accept="image/*" data-upload-city="photo" /></label>
              </div>
            </div>
            <div class="ed-field"><label>一句话印象</label><input data-field="tagline" value="${esc(c.tagline)}" /></div>
            <div class="ed-field"><label>旅行笔记</label><textarea data-field="note">${esc(c.note)}</textarea></div>
            <div class="ed-field"><label>记忆标签（逗号分隔）</label><input data-city-hi="1" value="${esc((c.highlights || []).join("，"))}" /></div>
          </div>`
          )
          .join("") +
        `<button type="button" class="ed-add-btn" id="edAddCityBtn">+ 新增去过的城市</button>`;

      body.querySelectorAll(".ed-card").forEach((card) => {
        const idx = Number(card.dataset.cityIdx);
        card.querySelectorAll("[data-field]").forEach((inp) => {
          inp.addEventListener("input", () => {
            cities[idx][inp.dataset.field] = inp.value;
            persistData();
            renderAll();
          });
        });
        card.querySelectorAll("[data-city-hi]").forEach((inp) => {
          inp.addEventListener("input", () => {
            cities[idx].highlights = inp.value.split(/[,，]/).map((s) => s.trim()).filter(Boolean);
            persistData();
            renderTravelSection();
          });
        });
        card.querySelectorAll("[data-upload-city]").forEach((fileInp) => {
          fileInp.addEventListener("change", () => {
            const f = fileInp.files && fileInp.files[0];
            if (!f) return;
            readFileAsDataUrl(f, (url) => {
              cities[idx].photo = url;
              persistData();
              renderTravelSection();
              renderEditorBody();
            });
          });
        });
      });

      body.querySelectorAll("[data-del-city]").forEach((btn) => {
        btn.addEventListener("click", () => {
          cities.splice(Number(btn.dataset.delCity), 1);
          persistData();
          renderAll();
          renderEditorBody();
        });
      });

      const addCity = document.getElementById("edAddCityBtn");
      if (addCity) {
        addCity.addEventListener("click", () => {
          cities.push({
            id: "city_" + Date.now(),
            name: "新城市",
            english: "NEW CITY",
            province: "2026 足迹",
            coords: "30.00° N · 116.00° E",
            tagline: "写下这座城市留给你的第一印象。",
            photo: cities[0]?.photo || "",
            mapX: 54,
            mapY: 42,
            highlights: ["城市漫步"],
            note: "记录这次旅行的难忘瞬间…"
          });
          persistData();
          renderAll();
          renderEditorBody();
        });
      }
      return;
    }

    if (tab === "hobby") {
      const h = d.hobby;
      body.innerHTML = `
        <div class="ed-card">
          <div class="ed-card-head"><strong>模型与黑听板块标题</strong></div>
          <div class="ed-field"><label>板块标题</label><input id="edHobbyTitle" value="${esc(h.sectionTitle)}" /></div>
          <div class="ed-field"><label>板块简介</label><textarea id="edHobbySub">${esc(h.sectionSubtitle)}</textarea></div>
        </div>
        ${h.models
          .map(
            (m, idx) => `
          <div class="ed-card" data-mod-idx="${idx}">
            <div class="ed-card-head">
              <strong>模型 #${idx + 1} · ${esc(m.name)}</strong>
              <button type="button" class="ed-danger-btn" data-del-mod="${idx}">删除</button>
            </div>
            <div class="ed-row-2">
              <div class="ed-field"><label>模型名称</label><input data-mfield="name" value="${esc(m.name)}" /></div>
              <div class="ed-field"><label>品牌</label><input data-mfield="brand" value="${esc(m.brand)}" /></div>
            </div>
            <div class="ed-field"><label>比例 / 规格</label><input data-mfield="scale" value="${esc(m.scale)}" /></div>
            <div class="ed-field">
              <label>模型照片（可换为你亲手拍的成品照！）</label>
              <div class="ed-img-row">
                <input type="text" data-mfield="photo" value="${esc(m.photo)}" />
                <label class="ed-upload-label">选图<input type="file" accept="image/*" data-upload-mod="photo" /></label>
              </div>
            </div>
            <div class="ed-field"><label>拼装心得</label><textarea data-mfield="note">${esc(m.note)}</textarea></div>
          </div>`
          )
          .join("")}
        <button type="button" class="ed-add-btn" id="edAddModelBtn">+ 新增拼好的模型</button>
        <div class="ed-card">
          <div class="ed-card-head"><strong>黑听伴侣 · 小约翰电台</strong></div>
          <div class="ed-row-2">
            <div class="ed-field"><label>标题</label><input id="edPodTitle" value="${esc(h.podcast.title)}" /></div>
            <div class="ed-field"><label>UP 主名</label><input id="edPodCreator" value="${esc(h.podcast.creator)}" /></div>
          </div>
          <div class="ed-field"><label>感受引言</label><textarea id="edPodQuote">${esc(h.podcast.quote)}</textarea></div>
          <div class="ed-field"><label>补充记录</label><textarea id="edPodNote">${esc(h.podcast.note)}</textarea></div>
        </div>
      `;

      document.getElementById("edHobbyTitle")?.addEventListener("input", (e) => {
        h.sectionTitle = e.target.value; persistData(); renderHobbySection();
      });
      document.getElementById("edHobbySub")?.addEventListener("input", (e) => {
        h.sectionSubtitle = e.target.value; persistData(); renderHobbySection();
      });
      document.getElementById("edPodTitle")?.addEventListener("input", (e) => {
        h.podcast.title = e.target.value; persistData(); renderHobbySection();
      });
      document.getElementById("edPodCreator")?.addEventListener("input", (e) => {
        h.podcast.creator = e.target.value; persistData(); renderAll();
      });
      document.getElementById("edPodQuote")?.addEventListener("input", (e) => {
        h.podcast.quote = e.target.value; persistData(); renderHobbySection();
      });
      document.getElementById("edPodNote")?.addEventListener("input", (e) => {
        h.podcast.note = e.target.value; persistData(); renderHobbySection();
      });

      body.querySelectorAll("[data-mod-idx]").forEach((card) => {
        const idx = Number(card.dataset.modIdx);
        card.querySelectorAll("[data-mfield]").forEach((inp) => {
          inp.addEventListener("input", () => {
            h.models[idx][inp.dataset.mfield] = inp.value;
            persistData();
            renderAll();
          });
        });
        card.querySelectorAll("[data-upload-mod]").forEach((fileInp) => {
          fileInp.addEventListener("change", () => {
            const f = fileInp.files && fileInp.files[0];
            if (!f) return;
            readFileAsDataUrl(f, (url) => {
              h.models[idx].photo = url;
              persistData();
              renderHobbySection();
              renderEditorBody();
              showToast("已替换模型成品照");
            });
          });
        });
      });

      body.querySelectorAll("[data-del-mod]").forEach((btn) => {
        btn.addEventListener("click", () => {
          h.models.splice(Number(btn.dataset.delMod), 1);
          persistData();
          renderAll();
          renderEditorBody();
        });
      });

      document.getElementById("edAddModelBtn")?.addEventListener("click", () => {
        h.models.push({
          id: "mod_" + Date.now(),
          name: "新机甲模型",
          english: "NEW UNIT",
          brand: "品牌名",
          scale: "1/100 比例",
          photo: h.models[0]?.photo || "",
          specs: [
            { label: "拼装状态", value: "已竣工" },
            { label: "备注", value: "可在 data.js 添加更多参数" }
          ],
          note: "写下拼这台模型时的体验…"
        });
        persistData();
        renderAll();
        renderEditorBody();
      });
      return;
    }

    if (tab === "io") {
      body.innerHTML = `
        <div class="ed-card">
          <div class="ed-card-head"><strong>导出永久配置文件（推荐）</strong></div>
          <p style="margin:0;font-size:13px;color:var(--ink-dim);line-height:1.7">
            点击下方按钮会下载一份最新的 <code>data.js</code>，将其覆盖文件夹中原来的 <code>data.js</code>，你的修改就会永久写入静态网页，发给朋友或部署上线都能直接生效。
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="ed-btn-primary" id="ioExportJsBtn">下载 data.js</button>
            <button type="button" class="ed-btn-secondary" id="ioExportJsonBtn">导出 JSON 备份</button>
          </div>
        </div>
        <div class="ed-card">
          <div class="ed-card-head"><strong>自由编辑 / 导入 JSON</strong></div>
          <p style="margin:0;font-size:12.5px;color:var(--ink-dim)">
            也可以直接粘贴整份 JSON 数据，点击「应用 JSON」即可一键更新整张年度报告。
          </p>
          <div class="ed-field">
            <textarea id="ioJsonBox" style="min-height:240px;font-family:var(--font-mono);font-size:12px">${esc(JSON.stringify(d, null, 2))}</textarea>
          </div>
          <button type="button" class="ed-btn-primary" id="ioApplyJsonBtn">应用上方 JSON 内容</button>
        </div>
      `;

      document.getElementById("ioExportJsBtn")?.addEventListener("click", exportDataJs);
      document.getElementById("ioExportJsonBtn")?.addEventListener("click", exportJson);
      document.getElementById("ioApplyJsonBtn")?.addEventListener("click", () => {
        try {
          const parsed = JSON.parse(document.getElementById("ioJsonBox").value);
          if (!parsed.meta || !Array.isArray(parsed.games)) throw new Error("缺少必要字段");
          state.data = parsed;
          persistData();
          renderAll();
          showToast("JSON 已成功应用并实时更新页面！");
        } catch (err) {
          showToast("JSON 格式有误：" + err.message);
        }
      });
    }
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportDataJs() {
    const header = `/**\n * ARTHALTER · 2026 年度总结 & AGA 颁奖盛典 — 内容配置文件\n * 由内置内容工作室导出，直接覆盖原 data.js 即可永久生效。\n */\n\nwindow.ANNUAL_REPORT_DATA = `;
    const code = header + JSON.stringify(state.data, null, 2) + ";\n";
    downloadFile("data.js", code, "application/javascript;charset=utf-8");
    showToast("已导出 data.js，覆盖原文件即可永久保存！");
  }

  function exportJson() {
    downloadFile("arthalter-2026-report.json", JSON.stringify(state.data, null, 2), "application/json;charset=utf-8");
    showToast("已导出 JSON 备份文件");
  }

  /* ==========================================================================
     SCROLL OBSERVERS, COUNT-UP NUMBERS & NAV SCROLL-SPY
     ========================================================================== */
  let revealObserver = null;

  function observeReveals() {
    const els = document.querySelectorAll(".reveal-up:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-visible"));
      runCountUps();
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              if (entry.target.querySelector(".count-num")) {
                animateCountUp(entry.target.querySelector(".count-num"));
              }
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05 && rect.bottom > -40) {
        el.classList.add("is-visible");
        const cn = el.querySelector(".count-num");
        if (cn) animateCountUp(cn);
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function animateCountUp(el) {
    if (!el || el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = Number(el.dataset.target) || 0;
    const start = performance.now();
    const dur = 850;
    function step(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function runCountUps() {
    document.querySelectorAll(".count-num").forEach(animateCountUp);
  }

  function initScrollChrome() {
    const topbar = document.getElementById("topbar");
    const railFill = document.getElementById("railFill");
    const sections = ["hero", "overview", "aga-games", "aga-books", "travel", "hobby", "epilogue"];

    function onScroll() {
      const y = window.scrollY;
      if (topbar) topbar.classList.toggle("scrolled", y > 40);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (y / maxScroll) * 100));
      if (railFill) railFill.style.height = `${pct.toFixed(1)}%`;

      let active = "hero";
      for (const id of sections) {
        const sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.36) {
          active = id;
        }
      }

      document.querySelectorAll(".nav-links a").forEach((a) => {
        a.classList.toggle("active", a.dataset.nav === active);
      });
      document.querySelectorAll("#railDots a").forEach((a) => {
        a.classList.toggle("active", a.dataset.section === active);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ==========================================================================
     GLOBAL EVENT WIRING
     ========================================================================== */
  function bindEvents() {
    // Sound toggle
    const soundBtn = document.getElementById("soundToggleBtn");
    soundBtn?.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      soundBtn.setAttribute("aria-pressed", String(state.soundEnabled));
      const lbl = soundBtn.querySelector(".btn-label");
      if (lbl) lbl.textContent = state.soundEnabled ? "音效开" : "音效关";
      if (state.soundEnabled) playRevealFanfare();
      showToast(state.soundEnabled ? "仪式音效已开启" : "仪式音效已静音");
    });

    // Mobile menu
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    mobileBtn?.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn?.setAttribute("aria-expanded", "false");
      });
    });

    // Game & Book award bulk controls
    document.getElementById("revealAllGameAwardsBtn")?.addEventListener("click", () => {
      state.data.gameAwards.forEach((a) => state.revealedGameAwards.add(a.id));
      playRevealFanfare();
      launchConfetti(document.getElementById("gameCeremonyStage"));
      renderGameAwardsSection();
      showToast("AGA 游戏大赏全部奖项已揭晓！");
    });

    document.getElementById("resetGameAwardsBtn")?.addEventListener("click", () => {
      state.revealedGameAwards.clear();
      playTick();
      renderGameAwardsSection();
      showToast("游戏奖项信封已重新封存");
    });

    document.getElementById("revealAllBookAwardsBtn")?.addEventListener("click", () => {
      state.data.bookAwards.forEach((a) => state.revealedBookAwards.add(a.id));
      playRevealFanfare();
      launchConfetti(document.getElementById("bookCeremonyStage"));
      renderBookAwardsSection();
      showToast("AGA 文学大赏全部奖项已揭晓！");
    });

    document.getElementById("resetBookAwardsBtn")?.addEventListener("click", () => {
      state.revealedBookAwards.clear();
      playTick();
      renderBookAwardsSection();
      showToast("文学奖项信封已重新封存");
    });

    // Filter pills
    document.querySelectorAll("#gameFilterPills .pill").forEach((p) => {
      p.addEventListener("click", () => {
        state.gameFilter = p.dataset.filter;
        document.querySelectorAll("#gameFilterPills .pill").forEach((x) => x.classList.toggle("active", x === p));
        renderPosterGrid({
          type: "game",
          gridId: "gamesPosterGrid",
          items: state.data.games,
          awards: state.data.gameAwards,
          filter: state.gameFilter
        });
        observeReveals();
      });
    });

    document.querySelectorAll("#bookFilterPills .pill").forEach((p) => {
      p.addEventListener("click", () => {
        state.bookFilter = p.dataset.filter;
        document.querySelectorAll("#bookFilterPills .pill").forEach((x) => x.classList.toggle("active", x === p));
        renderPosterGrid({
          type: "book",
          gridId: "booksPosterGrid",
          items: state.data.books,
          awards: state.data.bookAwards,
          filter: state.bookFilter
        });
        observeReveals();
      });
    });

    // Detail Modal close
    document.getElementById("detailModalClose")?.addEventListener("click", closeDetailModal);
    document.getElementById("detailModal")?.addEventListener("click", (e) => {
      if (e.target.id === "detailModal") closeDetailModal();
    });

    // Editor controls
    document.getElementById("openEditorBtn")?.addEventListener("click", () => openEditor());
    document.getElementById("epilogueEditBtn")?.addEventListener("click", () => openEditor("meta"));
    document.getElementById("closeEditorBtn")?.addEventListener("click", closeEditor);
    document.getElementById("editorBackdrop")?.addEventListener("click", closeEditor);
    document.getElementById("editorExportJsBtn")?.addEventListener("click", exportDataJs);
    document.getElementById("quickExportDataBtn")?.addEventListener("click", exportDataJs);

    document.getElementById("editorResetBtn")?.addEventListener("click", () => {
      if (!confirm("确定要放弃浏览器暂存修改，恢复为当前 data.js 的默认内容吗？")) return;
      localStorage.removeItem(STORAGE_KEY);
      state.data = deepClone(DEFAULT_DATA);
      renderAll();
      renderEditorBody();
      showToast("已恢复为 data.js 默认内容");
    });

    document.querySelectorAll("#editorTabs .ed-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.editorTab = btn.dataset.tab;
        renderEditorTabs();
        renderEditorBody();
      });
    });

    // Keyboard shortcuts: Esc closes modal/editor, E opens editor when not typing
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDetailModal();
        closeEditor();
      } else if (
        (e.key === "e" || e.key === "E") &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName || "")
      ) {
        openEditor();
      }
    });
  }

  /* ==========================================================================
     BOOTSTRAP
     ========================================================================== */
  function init() {
    initAmbientCanvas();
    renderAll();
    bindEvents();
    initScrollChrome();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
