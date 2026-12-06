/* Lunara Studio: page logic. Reads everything from shop.js (window.SHOP).
   Parts: text fill, hero scenes, nav, sounds, new arrivals rail, shop tabs and grid,
   product panel (colours swap photos, sizes, stitch to my size, complete the look),
   bag drawer (buy 2 saving, free delivery bar), checkout, review and WhatsApp order. */
(() => {
  "use strict";
  const S = window.SHOP;
  const SIGNBOARD = "94728728483";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const rs = n => "Rs " + Math.round(n).toLocaleString("en-US");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pic = p => `img/${p}.webp`;
  const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const arrow = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const check = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const PROD = Object.fromEntries(S.products.map(p => [p.id, p]));
  const fees = Object.values(S.delivery);

  /* ---------- text from shop.js ---------- */
  const T = {
    heroTitle: S.hero.title, heroLead: S.hero.lead, deliveryDays: S.deliveryDays, bank: S.bank,
    exchange: `${S.exchangeDays}-day exchange`, exchangeFact: `Size exchange within ${S.exchangeDays} days`,
    exchangeLong: `Within ${S.exchangeDays} days, unworn with the tag on`,
    deliveryFee: `${rs(Math.min(...fees))} to ${rs(Math.max(...fees))} by district. Free from ${rs(S.freeDelivery)}.`,
    saveLine: `Buy any 2, save ${rs(S.saveTwo)}.`,
    stitchLine: `Send your bust, waist, hip and length with the order. We stitch the piece to fit for ${rs(S.stitchExtra)} more, ready in ${S.stitchDays}.`
  };
  $$("[data-t]").forEach(el => { if (T[el.dataset.t] != null) el.textContent = T[el.dataset.t]; });
  $$("[data-fb]").forEach(a => { if (S.facebook) { a.href = S.facebook; a.target = "_blank"; a.rel = "noopener"; } else a.hidden = true; });
  const waLink = text => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  $$("[data-wa-chat]").forEach(a => { a.href = waLink(`Hello ${S.name}, I have a question about a dress.`); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-signboard]").forEach(a => { a.href = `https://wa.me/${SIGNBOARD}?text=${encodeURIComponent("Hi Signboard, I saw the " + S.name + " website. I'd like one for my business.")}`; a.target = "_blank"; a.rel = "noopener"; });

  if (S.seller) {
    const k = S.seller;
    const p1 = $('[data-seller="photo"]'), p2 = $('[data-seller="photo2"]');
    p1.src = pic(k.photo.replace(/^img\//, "")); p1.alt = k.alt || "";
    if (k.photo2) { p2.src = pic(k.photo2.replace(/^img\//, "")); p2.alt = k.alt2 || ""; } else p2.closest("figure").remove();
    $('[data-seller="title"]').textContent = k.title;
    $('[data-seller="story"]').innerHTML = k.story.map(t => `<p>${esc(t)}</p>`).join("");
  }

  const toastEl = $(".toast"); let toastT;
  const toast = msg => { const top = [...document.querySelectorAll("dialog[open]")].pop(); (top || document.body).append(toastEl); toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2800); };

  /* =====================================================================================
     SOUNDS: made in the browser (no sound files). Only after a tap, never on their own.
     ===================================================================================== */
  const Snd = (() => {
    let ctx = null, on = S.sounds !== false;
    try { const v = localStorage.getItem("lu-sound"); if (v != null) on = v === "1"; } catch (e) {}
    const btns = $$(".sound");
    const paint = () => btns.forEach(btn => { btn.setAttribute("aria-pressed", String(on)); btn.setAttribute("aria-label", on ? "Sounds on. Turn sounds off" : "Sounds off. Turn sounds on"); });
    if (S.sounds === false) btns.forEach(b => b.remove()); else paint();
    const ac = () => {
      if (!on) return null;
      if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    };
    const tone = (freq, dur, type = "sine", peak = 0.08, delay = 0, to = null) => {
      const c = ac(); if (!c) return; const t = c.currentTime + delay;
      const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
      const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
    };
    return {
      tick() { tone(1250, 0.05, "sine", 0.035); },
      boop() { tone(520, 0.16, "triangle", 0.06, 0, 780); },
      add() { tone(660, 0.12, "sine", 0.07); tone(990, 0.2, "sine", 0.06, 0.07); },
      chime() { [784, 988, 1319, 1568].forEach((f, i) => tone(f, 0.5, "triangle", 0.07, i * 0.09)); },
      toggle() { on = !on; try { localStorage.setItem("lu-sound", on ? "1" : "0"); } catch (e) {} paint(); if (on) { tone(660, 0.12, "triangle", 0.06); tone(990, 0.16, "triangle", 0.06, 0.08); } }
    };
  })();
  $$(".sound").forEach(b => b.addEventListener("click", () => Snd.toggle()));

  /* =====================================================================================
     HERO: one scene per kind of clothing
     ===================================================================================== */
  const hero = $(".hero");
  const stage = $(".hero__stage");
  const wordEl = $(".hero__word");
  const picBox = $(".hero__pic");
  const tagBtn = $(".hero__tag");
  const flavBox = $(".flavours");
  const shopBtn = $("[data-hero-shop]");
  const scenes = S.hero.scenes;
  let cur = -1, timer = null, paused = false, hovering = false, visible = true, busy = false;
  hero.style.setProperty("--sec", S.hero.seconds + "s");
  if (reduce) hero.classList.add("is-still");

  scenes.forEach((sc, i) => {
    const b = h(`<button class="flavour" type="button" aria-pressed="false" style="--sw:${sc.ink}"><span class="flavour__dot"></span>${esc(sc.tab)}</button>`);
    b.addEventListener("click", () => { if (i !== cur) Snd.boop(); show(i); restart(); });
    flavBox.append(b);
  });

  // the big word must never touch the headline: on bigger screens it fills the free space above the text
  const copyBox = $(".hero__copy");
  function fitWord() {
    const r = stage.getBoundingClientRect();
    wordEl.style.fontSize = "200px";
    const w = wordEl.scrollWidth || 1;
    const phone = r.width < 900;
    if (phone) {
      wordEl.style.top = ""; wordEl.style.visibility = "";
      wordEl.style.fontSize = Math.min(200 * r.width * 0.94 / w, r.height * 0.3 / 0.9) + "px";
      return;
    }
    const free = copyBox.getBoundingClientRect().top - r.top;   // room between the top of the hero and the headline block
    const size = Math.min(200 * r.width * 0.5 / w, (free - 36) / 1.18);
    wordEl.style.fontSize = Math.max(size, 0) + "px";
    wordEl.style.top = (free - 12) / 2 + "px";
    wordEl.style.visibility = size < 64 ? "hidden" : "";
    fitFrame(r);
  }
  // the photo must end above the price line and tabs: size it to the space left in the hero
  const frame = $(".hero__frame"), switchBox = $(".hero__switch");
  function fitFrame(r) {
    frame.style.width = ""; frame.style.top = "";
    if (r.width < 900) return;
    const room = switchBox.getBoundingClientRect().top - r.top - 48;   // 24px air above and below
    const natural = frame.getBoundingClientRect().width;
    const w = Math.max(180, Math.min(natural, room * 0.8));
    frame.style.width = w + "px";
    frame.style.top = 24 + room / 2 + "px";
  }
  function letters(word) {
    wordEl.innerHTML = [...word].map(c => c === " " ? `<span class="l">&nbsp;</span>` : `<span class="l">${esc(c)}</span>`).join("");
    fitWord();
    return $$(".l", wordEl);
  }
  function setScene(sc) {
    const root = document.documentElement.style;
    root.setProperty("--scene-bg", sc.bg); root.setProperty("--scene-ink", sc.ink);
    $('meta[name="theme-color"]').content = sc.bg;
    $("[data-hero-from-label]").textContent = sc.fromLabel || `${sc.tab} from`;
    $("[data-hero-from]").textContent = (sc.fromPlus ? "+" : "") + rs(sc.from);
    if (sc.cat === "stitch") { shopBtn.textContent = "Get it made for me"; shopBtn.href = "#custom"; }
    else { shopBtn.textContent = `Shop ${sc.tab.toLowerCase()}`; shopBtn.href = "#shop"; }
    $$(".flavour", flavBox).forEach((b, k) => b.setAttribute("aria-pressed", String(k === cur)));
    const a = $$(".flavour", flavBox)[cur]; if (a) { a.style.animation = "none"; void a.offsetWidth; a.style.animation = ""; }
    // the little product card on the photo
    const p = sc.pick && PROD[sc.pick];
    if (p) {
      tagBtn.hidden = false; tagBtn.dataset.id = p.id;
      $("img", tagBtn).src = pic(p.colours[0].photos[0]);
      $("b", tagBtn).textContent = p.name; $("small", tagBtn).textContent = rs(p.price);
      tagBtn.setAttribute("aria-label", `See the ${p.name}, ${rs(p.price)}`);
    } else tagBtn.hidden = true;
  }
  function heroImage(sc) {
    const im = new Image();
    im.alt = sc.alt || ""; im.decoding = "async";
    im.srcset = `${sc.photo}-560.webp 560w, ${sc.photo}.webp 900w`;
    im.sizes = "(max-width: 899px) 70vw, 40vw";
    im.src = `${sc.photo}.webp`;
    return im;
  }
  function show(i) {
    if (i === cur || busy) return;
    const first = cur === -1;
    const prev = cur; cur = i;
    const sc = scenes[i];
    setScene(sc);
    const old = picBox.querySelector(":scope > img");
    const im = heroImage(sc);
    picBox.append(im);
    if (reduce || first) {
      if (old) old.remove();
      letters(sc.word);
      if (first && !reduce) intro();
      return;
    }
    busy = true;
    const dir = i > prev || (prev === scenes.length - 1 && i === 0) ? 1 : -1;
    if (old) old.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-10 * dir}%) scale(.94)` }],
      { duration: 480, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" }).finished.then(() => old.remove());
    im.animate([{ opacity: 0, transform: `translateX(${10 * dir}%) scale(.94)` }, { opacity: 1, transform: "none" }],
      { duration: 900, delay: 200, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    if (!tagBtn.hidden) tagBtn.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: 650, easing: "cubic-bezier(.34,1.3,.5,1)", fill: "backwards" });
    const outs = $$(".l", wordEl).map((l, k) => l.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-30%)" }],
      { duration: 300, delay: k * 18, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" }).finished);
    Promise.all(outs).then(() => {
      letters(sc.word).forEach((l, k) => l.animate([{ opacity: 0, transform: "translateY(45%)" }, { opacity: 1, transform: "none" }],
        { duration: 760, delay: k * 38, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
      setTimeout(() => { busy = false; }, 500);
    });
  }
  function intro() {
    const im = picBox.querySelector(":scope > img");
    im.animate([{ opacity: 0, transform: "translateY(6%) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 1100, delay: 250, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    $$(".l", wordEl).forEach((l, k) => l.animate([{ opacity: 0, transform: "translateY(50%)" }, { opacity: 1, transform: "none" }], { duration: 900, delay: 80 + k * 50, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
    if (!tagBtn.hidden) tagBtn.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: 900, easing: "cubic-bezier(.34,1.3,.5,1)", fill: "backwards" });
    $$(".hero__copy > *, .hero__switch").forEach((el, k) => el.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 800, delay: 200 + k * 90, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
  }
  const running = () => !reduce && !paused && !hovering && visible && !document.hidden && !document.querySelector("dialog[open]");
  function restart() {
    clearTimeout(timer);
    hero.classList.toggle("is-paused", !running() && !reduce);
    if (running()) timer = setTimeout(() => { show((cur + 1) % scenes.length); restart(); }, S.hero.seconds * 1000);
  }
  const pauseBtn = $(".hero__pause");
  pauseBtn.addEventListener("click", () => {
    paused = reduce ? false : !paused;
    if (reduce) { show((cur + 1) % scenes.length); return; }
    pauseBtn.setAttribute("aria-pressed", String(paused));
    pauseBtn.setAttribute("aria-label", paused ? "Play the slideshow" : "Pause the slideshow");
    restart();
  });
  const ui = $(".hero__switch");
  [ui, tagBtn].forEach(el => {
    el.addEventListener("pointerenter", () => { hovering = true; restart(); });
    el.addEventListener("pointerleave", () => { hovering = false; restart(); });
    el.addEventListener("focusin", () => { hovering = true; restart(); });
    el.addEventListener("focusout", () => { hovering = false; restart(); });
  });
  document.addEventListener("visibilitychange", restart);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; restart(); }, { threshold: 0.2 }).observe(hero);

  let sx = null;
  hero.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", e => {
    if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50 && !e.target.closest(".flavours")) { show((cur + (dx < 0 ? 1 : scenes.length - 1)) % scenes.length); restart(); }
  }, { passive: true });

  if (finePointer && !reduce) {
    let raf = 0;
    hero.addEventListener("pointermove", e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        stage.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5).toFixed(3));
        stage.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5).toFixed(3));
      });
    });
    hero.addEventListener("pointerleave", () => { stage.style.setProperty("--mx", 0); stage.style.setProperty("--my", 0); });
  }
  tagBtn.addEventListener("click", () => { Snd.tick(); openProduct(PROD[tagBtn.dataset.id]); });
  shopBtn.addEventListener("click", () => {
    const sc = scenes[cur];
    if (sc.cat !== "stitch") pickTab(sc.cat);
  });

  show(0);
  addEventListener("resize", fitWord, { passive: true });
  document.fonts && document.fonts.ready.then(fitWord);
  setTimeout(restart, 600);

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const waFloat = $(".wa-float");
  const onScroll = () => {
    const past = scrollY > hero.offsetTop + hero.offsetHeight - nav.offsetHeight - 40;
    nav.classList.toggle("is-scrolled", past);
    waFloat.classList.toggle("away", scrollY < hero.offsetHeight * 0.6);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const toggle = $(".nav__toggle"), sheet = $("#sheet");
  const setSheet = open => { toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "Close the menu" : "Open the menu"); sheet.hidden = !open; document.body.style.overflow = open ? "hidden" : ""; if (open) nav.classList.add("is-scrolled"); else onScroll(); };
  toggle.addEventListener("click", () => setSheet(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", sheet).forEach(a => a.addEventListener("click", () => setSheet(false)));
  addEventListener("keydown", e => { if (e.key === "Escape" && !sheet.hidden) setSheet(false); });

  const track = $(".strip__track"); const list = $(".strip__list", track);
  const copy = list.cloneNode(true); copy.setAttribute("aria-hidden", "true"); track.append(copy);

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$("[data-reveal]").forEach(el => io.observe(el));

  /* =====================================================================================
     PRODUCT CARDS
     ===================================================================================== */
  const badgeOf = p => p.soldOut ? `<span class="tag tag--out">Sold out</span>`
    : p.badge === "new" ? `<span class="tag tag--new">New</span>`
    : p.badge === "low" ? `<span class="tag tag--low">Only 2 left</span>` : "";
  const secondPhoto = p => p.colours[0].photos[1] || (p.colours[1] && p.colours[1].photos[0]) || null;

  function card(p, i = 0) {
    const two = secondPhoto(p);
    const c = h(`<article class="card prod${p.soldOut ? " is-out" : ""}${two ? " has-two" : ""}" style="--i:${i}">
      <button class="card__media" type="button" aria-label="${esc(p.name)}, ${rs(p.price)}. See colours and sizes">
        ${badgeOf(p)}
        <img class="card__a" src="${pic(p.colours[0].photos[0])}" alt="" width="760" height="950" loading="lazy" decoding="async">
        ${two ? `<img class="card__b" src="${pic(two)}" alt="" width="760" height="950" loading="lazy" decoding="async">` : ""}
        <span class="card__quick">${p.soldOut ? "Tell me when it's back" : "Choose size"}</span>
      </button>
      <div class="card__body">
        <h3 class="card__name">${esc(p.name)}</h3>
        <div class="card__row"><span class="price">${rs(p.price)}</span>
          <span class="cdots">${p.colours.map((k, n) => `<button type="button" class="cdot" style="--c:${k.hex}" data-c="${n}" aria-label="${esc(k.name)}" aria-pressed="${n === 0}"></button>`).join("")}</span></div>
      </div></article>`);
    let colour = 0;
    $(".card__media", c).addEventListener("click", () => { Snd.tick(); openProduct(p, colour); });
    $(".card__name", c).addEventListener("click", () => { Snd.tick(); openProduct(p, colour); });
    $$(".cdot", c).forEach(d => d.addEventListener("click", e => {
      e.stopPropagation(); colour = +d.dataset.c; Snd.tick();
      $$(".cdot", c).forEach(x => x.setAttribute("aria-pressed", String(x === d)));
      const k = p.colours[colour];
      $(".card__a", c).src = pic(k.photos[0]);
      const b = $(".card__b", c); if (b) b.src = pic(k.photos[1] || (p.colours[(colour + 1) % p.colours.length].photos[0]));
    }));
    return c;
  }

  /* ---------- new arrivals rail: glides slowly; touch, hover or focus stops it ---------- */
  const rail = $("#new-rail"), railTrack = $("#new-track");
  const newItems = S.newIn.map(id => PROD[id]).filter(Boolean);
  let railHold = false, railIdle = 0, railLoop = false, railSet = 0, railLast = 0, railVisible = false;
  const SPEED = 26;
  function renderRail() {
    railTrack.innerHTML = "";
    newItems.forEach((p, i) => railTrack.append(card(p, i)));
    requestAnimationFrame(() => {
      railSet = railTrack.scrollWidth;
      railLoop = !reduce && railSet > rail.clientWidth * 1.15;
      rail.classList.toggle("is-static", !railLoop);
      if (railLoop) {
        for (let n = 0; n < 2; n++) newItems.forEach((p, i) => { const k = card(p, i); k.setAttribute("aria-hidden", "true"); $$("button, a", k).forEach(b => b.tabIndex = -1); railTrack.append(k); });
        const kids = railTrack.children;
        railSet = kids[newItems.length].offsetLeft - kids[0].offsetLeft;
        rail.scrollLeft = railSet;
      } else rail.scrollLeft = 0;
    });
  }
  function railTick(t) {
    const dt = railLast ? Math.min(64, t - railLast) : 16; railLast = t;
    if (railLoop && !railHold && railVisible && performance.now() > railIdle && !document.querySelector("dialog[open]")) rail.scrollLeft += SPEED * dt / 1000;
    if (railLoop) {
      if (rail.scrollLeft < railSet * 0.5) rail.scrollLeft += railSet;
      else if (rail.scrollLeft > railSet * 1.5) rail.scrollLeft -= railSet;
    }
    requestAnimationFrame(railTick);
  }
  const holdOn = () => { railHold = true; };
  const holdOff = () => { railHold = false; railIdle = performance.now() + 2500; };
  rail.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") holdOn(); });
  rail.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") holdOff(); });
  rail.addEventListener("touchstart", holdOn, { passive: true });
  rail.addEventListener("touchend", holdOff, { passive: true });
  rail.addEventListener("focusin", holdOn); rail.addEventListener("focusout", holdOff);
  let dragX = null, dragS = 0, moved = false;
  rail.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; dragX = e.clientX; dragS = rail.scrollLeft; moved = false; });
  addEventListener("pointermove", e => { if (dragX == null) return; const d = e.clientX - dragX; if (Math.abs(d) > 4) { moved = true; rail.classList.add("is-drag"); } rail.scrollLeft = dragS - d; });
  addEventListener("pointerup", () => { if (dragX == null) return; dragX = null; setTimeout(() => rail.classList.remove("is-drag"), 0); });
  rail.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  new IntersectionObserver(([e]) => { railVisible = e.isIntersecting; }).observe(rail);
  if (!reduce) requestAnimationFrame(railTick);
  let railW = innerWidth;
  addEventListener("resize", () => { if (innerWidth === railW) return; railW = innerWidth; renderRail(); }, { passive: true });
  renderRail();

  /* ---------- shop: tabs and grid ---------- */
  const grid = $("#shop-grid"), tabBox = $('[data-tabs="shop"]');
  const FIRST = 8;   // "All" shows this many, then a button for the rest
  function renderGrid(cat, all = false) {
    const items = S.products.filter(p => cat === "All" || p.cat === cat);
    const shown = cat === "All" && !all ? items.slice(0, FIRST) : items;
    grid.innerHTML = "";
    shown.forEach((p, i) => grid.append(card(p, i % FIRST)));
    $(".shop__more")?.remove();
    if (shown.length < items.length) {
      const b = h(`<div class="shop__more"><button class="btn btn--ghost" type="button">Show all ${items.length} pieces</button></div>`);
      $("button", b).addEventListener("click", () => { Snd.tick(); renderGrid(cat, true); });
      grid.after(b);
    }
  }
  const tabNames = ["All", ...S.categories];
  tabBox.innerHTML = `<span class="tabs__pill" aria-hidden="true"></span>`;
  const pill = $(".tabs__pill", tabBox);
  const movePill = b => { pill.style.width = b.offsetWidth + "px"; pill.style.transform = `translateX(${b.offsetLeft}px)`; };
  function pickTab(name, sound) {
    const b = $$(".tab", tabBox).find(t => t.textContent === name); if (!b) return;
    $$(".tab", tabBox).forEach(t => t.setAttribute("aria-selected", String(t === b)));
    movePill(b);
    tabBox.scrollTo({ left: b.offsetLeft - (tabBox.clientWidth - b.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    if (sound) Snd.tick();
    renderGrid(name);
  }
  tabNames.forEach((n, i) => {
    const b = h(`<button class="tab" type="button" role="tab" aria-selected="${i === 0}">${esc(n)}</button>`);
    b.addEventListener("click", () => pickTab(n, true));
    tabBox.append(b);
  });
  const sel = () => movePill($('.tab[aria-selected="true"]', tabBox));
  requestAnimationFrame(sel); document.fonts && document.fonts.ready.then(sel);
  addEventListener("resize", sel, { passive: true });
  renderGrid("All");

  /* ---------- size chart ---------- */
  $(".chart tbody").innerHTML = S.sizeChart.map(r => `<tr><th scope="row">${r.size}</th><td>${r.bust}</td><td>${r.waist}</td><td>${r.hip}</td></tr>`).join("");

  /* ---------- reviews ---------- */
  const star = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z"/></svg>`;
  const fbSmall = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/></svg>`;
  if (S.reviews && S.reviews.length) {
    $(".reviews__sample").hidden = !S.reviewsSample;
    $(".reviews__grid").innerHTML = S.reviews.map((r, i) => `<figure class="rev" style="--dl:${(i % 3) * 110}ms">
      ${r.photo ? `<div class="rev__photo"><img src="${r.photo}.webp" alt="" loading="lazy" decoding="async" width="820" height="1025"></div>` : ""}
      <div class="rev__body"><div class="rev__stars" role="img" aria-label="${r.stars} out of 5 stars">${star.repeat(r.stars)}</div>
      <blockquote class="rev__text">${esc(r.text)}</blockquote>
      <figcaption class="rev__who"><span class="rev__av" aria-hidden="true">${esc(r.name.trim()[0])}</span><b>${esc(r.name)}</b>${S.facebook ? `<span class="rev__fb" title="Review on Facebook">${fbSmall}</span>` : ""}</figcaption></div></figure>`).join("");
    $$(".rev").forEach(el => io.observe(el));
  } else $("#reviews").remove();

  /* ---------- FAQ ---------- */
  $(".faq__list").innerHTML = S.faq.map((f, i) => `<details class="qa"${i === 0 ? " open" : ""}><summary>${esc(f.q)}<i aria-hidden="true"></i></summary><div class="qa__a"><div><p>${esc(f.a)}</p></div></div></details>`).join("");

  /* ---------- dialogs: lock the page behind ---------- */
  const lock = () => { document.documentElement.classList.toggle("is-locked", !!document.querySelector("dialog[open]")); restart(); };
  function openDialog(d) { if (!d.open) d.showModal(); lock(); }
  function closeDialog(d) { if (d.open) d.close(); lock(); }
  $$("dialog").forEach(d => {
    d.addEventListener("close", lock);
    d.addEventListener("click", e => { if (e.target === d) closeDialog(d); });   // tap outside the box
  });

  /* =====================================================================================
     PRODUCT PANEL
     ===================================================================================== */
  const pd = $(".pd");
  const pdMain = $(".pd__main img", pd), pdThumbs = $(".pd__thumbs", pd);
  const pdSizes = $("[data-pd-sizes]", pd), pdErr = $("[data-pd-err]", pd), pdAdd = $("[data-pd-add]", pd);
  const pdNotify = $("[data-pd-notify]", pd), pdStitch = $("[data-pd-stitch]", pd), pdMeas = $("[data-pd-meas]", pd);
  let P = null, pc = 0, psize = "", pqty = 1, pphoto = 0;
  const care = p => p.care || (p.id === "sequin" ? "Hand wash cold only. Do not iron the sequins."
    : p.cat === "Party wear" ? "Dry clean, or hand wash cold. Do not wring. Cool iron on the reverse."
    : "Gentle wash in cold water, inside out. Dry in the shade. Warm iron.");
  const isSold = (p, s) => p.soldOut || p.sold.includes(s);
  const notifyText = (p, s) => `Hello ${S.name}, please tell me when the ${p.name} (${p.colours[pc].name}${s ? ", size " + s : ""}) is back.`;

  function openProduct(p, colour = 0) {
    P = p; pc = colour; psize = ""; pqty = 1; pphoto = 0;
    pdStitch.checked = false; pdMeas.hidden = true; $$("input", pdMeas).forEach(i => { i.value = ""; });
    $(".pd__cat", pd).textContent = p.cat;
    $(".pd__name", pd).textContent = p.name;
    $(".pd__about", pd).textContent = p.about;
    $("[data-pd-fabric]", pd).textContent = p.fabric;
    $("[data-pd-length]", pd).textContent = p.length;
    $("[data-pd-care]", pd).textContent = care(p);
    $("[data-pd-stitchblock]", pd).hidden = !p.stitch || !!p.soldOut;
    $("[data-pd-stitch-note]", pd).textContent = `+ ${rs(S.stitchExtra)}, ready in ${S.stitchDays}`;
    $(".pd__more", pd).open = false;
    $("[data-pd-dots]", pd).innerHTML = p.colours.map((k, n) => `<button type="button" class="dot" style="--c:${k.hex}" data-c="${n}" aria-label="${esc(k.name)}" aria-pressed="${n === pc}"></button>`).join("");
    pdSizes.innerHTML = S.sizes.map(s => `<button type="button" class="size${isSold(p, s) ? " is-out" : ""}" data-s="${s}" aria-pressed="false"${isSold(p, s) ? ` aria-label="${s}, sold out"` : ""}>${s}</button>`).join("");
    renderLook();
    paintProduct();
    openDialog(pd);
    $(".pd__box", pd).scrollTop = 0;
    $(".pd__info", pd).scrollTop = 0;
  }
  function paintProduct() {
    const p = P, k = p.colours[pc], st = pdStitch.checked;
    const photos = k.photos;
    pdMain.src = pic(photos[pphoto] || photos[0]);
    pdMain.alt = `${p.name} in ${k.name.toLowerCase()}`;
    pdThumbs.innerHTML = photos.length > 1 ? photos.map((f, n) => `<button type="button" class="thumb" data-ph="${n}" aria-pressed="${n === pphoto}" aria-label="Photo ${n + 1}"><img src="${pic(f)}" alt="" width="760" height="950"></button>`).join("") : "";
    $("[data-pd-colour]", pd).textContent = k.name;
    $$(".dot", pd).forEach(d => d.setAttribute("aria-pressed", String(+d.dataset.c === pc)));
    $(".pd__price", pd).innerHTML = st ? `${rs(p.price + S.stitchExtra)} <small>with stitching</small>` : rs(p.price);
    $$(".size", pdSizes).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.s === psize && !st)));
    $("[data-pd-size-name]", pd).textContent = st ? ": stitched to your size" : psize ? `: ${psize}` : "";
    pdSizes.classList.toggle("is-off", st);
    $("[data-pd-qty]", pd).textContent = pqty;
    if (p.soldOut) {
      pdAdd.disabled = true; pdAdd.textContent = "Sold out";
      pdNotify.hidden = false; pdNotify.textContent = "Tell me when it's back"; pdNotify.href = waLink(notifyText(p, ""));
    } else {
      pdAdd.disabled = false; pdAdd.textContent = `Add to bag · ${rs((p.price + (st ? S.stitchExtra : 0)) * pqty)}`;
    }
    pdErr.textContent = "";
  }
  pd.addEventListener("click", e => {
    const d = e.target.closest(".dot");
    if (d) { pc = +d.dataset.c; pphoto = 0; Snd.tick(); paintProduct(); return; }
    const t = e.target.closest(".thumb");
    if (t) { pphoto = +t.dataset.ph; Snd.tick(); paintProduct(); return; }
    const s = e.target.closest(".size");
    if (s) {
      if (pdStitch.checked) { pdStitch.checked = false; pdMeas.hidden = true; }
      if (isSold(P, s.dataset.s)) {
        psize = ""; Snd.tick(); paintProduct();
        pdNotify.hidden = false; pdNotify.textContent = `${s.dataset.s} is sold out. Tell me when it's back`; pdNotify.href = waLink(notifyText(P, s.dataset.s));
        return;
      }
      psize = s.dataset.s; Snd.tick(); if (!P.soldOut) pdNotify.hidden = true; paintProduct(); return;
    }
    const q = e.target.closest("[data-q]");
    if (q) { pqty = Math.max(1, Math.min(9, pqty + +q.dataset.q)); Snd.tick(); paintProduct(); return; }
    if (e.target.closest("[data-pd-close]")) { closeDialog(pd); return; }
    if (e.target.closest("[data-pd-guide]")) { closeDialog(pd); return; }
  });
  pdStitch.addEventListener("change", () => { Snd.tick(); pdMeas.hidden = !pdStitch.checked; if (pdStitch.checked) { psize = ""; pdNotify.hidden = true; } paintProduct(); if (pdStitch.checked) $("input", pdMeas).focus({ preventScroll: true }); });
  // swipe the main photo on phones
  let px = null;
  $(".pd__main", pd).addEventListener("touchstart", e => { px = e.touches[0].clientX; }, { passive: true });
  $(".pd__main", pd).addEventListener("touchend", e => {
    if (px == null) return; const dx = e.changedTouches[0].clientX - px; px = null;
    const n = P.colours[pc].photos.length; if (n < 2 || Math.abs(dx) < 40) return;
    pphoto = (pphoto + (dx < 0 ? 1 : n - 1)) % n; paintProduct();
  }, { passive: true });

  pdAdd.addEventListener("click", () => {
    const st = pdStitch.checked;
    let meas = null;
    if (st) {
      meas = {}; $$("input", pdMeas).forEach(i => { const v = i.value.trim(); if (v) meas[i.dataset.m] = v; });
      if (!meas.bust || !meas.waist) { pdErr.textContent = "Add at least your bust and waist so we can stitch it."; $(meas.bust ? '[data-m="waist"]' : '[data-m="bust"]', pdMeas).focus(); return; }
    } else if (!psize) {
      pdErr.textContent = "Pick your size first."; pdSizes.classList.remove("shake"); void pdSizes.offsetWidth; pdSizes.classList.add("shake"); return;
    }
    addLine({ id: P.id, c: pc, size: st ? "" : psize, meas, qty: pqty });
    Snd.add();
    closeDialog(pd);
    openBag("bag");
  });

  /* complete the look: one tap adds it in the size you picked */
  function renderLook() {
    const items = (P.look || []).map(id => PROD[id]).filter(x => x && !x.soldOut).slice(0, 3);
    $("[data-pd-lookblock]", pd).hidden = !items.length;
    $("[data-pd-look]", pd).innerHTML = items.map(x => `<div class="look__item" data-id="${x.id}">
      <button type="button" class="look__pic" data-look-open aria-label="See the ${esc(x.name)}"><img src="${pic(x.colours[0].photos[0])}" alt="" width="760" height="950" loading="lazy"></button>
      <div class="look__txt"><b>${esc(x.name)}</b><span>${rs(x.price)}</span></div>
      <button type="button" class="look__add" data-look-add aria-label="Add the ${esc(x.name)} to the bag">+ Add</button></div>`).join("");
  }
  $("[data-pd-look]", pd).addEventListener("click", e => {
    const it = e.target.closest(".look__item"); if (!it) return;
    const x = PROD[it.dataset.id];
    if (e.target.closest("[data-look-open]")) { Snd.tick(); openProduct(x); return; }
    const b = e.target.closest("[data-look-add]"); if (!b) return;
    const size = pdStitch.checked ? "" : psize;
    if (!size) { pdErr.textContent = pdStitch.checked ? "Stitched pieces: open the piece to add your measurements." : "Pick your size above, then tap + Add."; return; }
    if (isSold(x, size)) { pdErr.textContent = `The ${x.name} is sold out in ${size}. Tap its photo to see other sizes.`; return; }
    addLine({ id: x.id, c: 0, size, meas: null, qty: 1 });
    Snd.add(); b.innerHTML = `${check} Added`; b.disabled = true; pdErr.textContent = "";
    toast(`${x.name} (${size}) added to your bag.`);
  });

  /* =====================================================================================
     BAG
     ===================================================================================== */
  const bagD = $(".bag");
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem("lu-bag") || "[]").filter(l => PROD[l.id]); } catch (e) { bag = []; }
  const saveBag = () => { try { localStorage.setItem("lu-bag", JSON.stringify(bag)); } catch (e) {} };
  const sameLine = (a, b) => a.id === b.id && a.c === b.c && a.size === b.size && JSON.stringify(a.meas) === JSON.stringify(b.meas);
  function addLine(l) {
    const hit = bag.find(x => sameLine(x, l));
    if (hit) hit.qty = Math.min(9, hit.qty + l.qty); else bag.push(l);
    saveBag(); paintCount(true);
  }
  const linePrice = l => PROD[l.id].price + (l.meas ? S.stitchExtra : 0);
  const pieces = () => bag.reduce((n, l) => n + l.qty, 0);
  function sums(district) {
    const items = bag.reduce((n, l) => n + linePrice(l) * l.qty, 0);
    const save = pieces() >= 2 ? S.saveTwo : 0;
    const after = items - save;
    const free = after >= S.freeDelivery;
    const fee = district ? (free ? 0 : S.delivery[district]) : null;
    return { items, save, after, free, fee, total: after + (fee || 0) };
  }
  const countEl = $("[data-bag-count]"), bagBtn = $("[data-open-bag]");
  function paintCount(bump) {
    const n = pieces();
    countEl.textContent = n; bagBtn.classList.toggle("has", n > 0);
    bagBtn.setAttribute("aria-label", `Open your bag, ${n} piece${n === 1 ? "" : "s"}`);
    if (bump && !reduce) bagBtn.animate([{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 450, easing: "cubic-bezier(.34,1.4,.5,1)" });
  }
  paintCount();

  const form = $(".checkout"), districtSel = $("#c-district");
  Object.keys(S.delivery).sort().forEach(d => districtSel.append(new Option(`${d} · ${rs(S.delivery[d])}`, d)));
  try { const saved = JSON.parse(localStorage.getItem("lu-you") || "{}"); ["name", "phone", "address", "district"].forEach(k => { if (saved[k]) form.elements[k].value = saved[k]; }); } catch (e) {}
  let view = "bag";
  const goBtn = $("[data-bag-go]"), bagErr = $("[data-bag-err]");

  function lineDesc(l) {
    const p = PROD[l.id], k = p.colours[l.c];
    return `${k.name}, ${l.meas ? "stitched to size" : "size " + l.size}`;
  }
  function paintBag() {
    const empty = !bag.length;
    $("[data-bag-empty]", bagD).hidden = !empty;
    $("[data-freebar]", bagD).hidden = empty;
    $("[data-bag-foot]", bagD).hidden = empty;
    if (empty && view !== "bag") setView("bag");
    $("[data-bag-title]", bagD).textContent = view === "bag" ? `Your bag${empty ? "" : ` (${pieces()})`}` : "Delivery details";
    $("[data-bag-lines]", bagD).innerHTML = bag.map((l, i) => {
      const p = PROD[l.id], k = p.colours[l.c];
      return `<li class="line" data-i="${i}">
        <img src="${pic(k.photos[0])}" alt="" width="760" height="950">
        <div class="line__body">
          <b>${esc(p.name)}</b>
          <span>${esc(lineDesc(l))}</span>
          ${l.meas ? `<span class="line__meas">${esc(Object.entries(l.meas).map(([a, b]) => `${a} ${b}`).join(", "))} in</span>` : ""}
          <div class="line__row">
            <div class="stepper stepper--s" role="group" aria-label="Quantity of ${esc(p.name)}"><button type="button" data-lq="-1" aria-label="One less">−</button><output>${l.qty}</output><button type="button" data-lq="1" aria-label="One more">+</button></div>
            <button type="button" class="line__rm" data-rm>Remove</button>
          </div>
        </div>
        <strong class="line__price">${rs(linePrice(l) * l.qty)}</strong>
      </li>`;
    }).join("");
    const s = sums(form.elements.district.value);
    // free delivery bar
    const left = S.freeDelivery - s.after;
    $("[data-free-text]", bagD).innerHTML = left > 0 ? `Add <b>${rs(left)}</b> more for free delivery` : `<b>Free delivery</b> on this order`;
    $("[data-free-fill]", bagD).style.transform = `scaleX(${Math.min(1, Math.max(0.03, s.after / S.freeDelivery))})`;
    $("[data-freebar]", bagD).classList.toggle("is-done", left <= 0);
    // sums
    const district = form.elements.district.value;
    const rows = [[`Items (${pieces()})`, rs(s.items)]];
    if (s.save) rows.push([`Buy 2 saving`, `− ${rs(s.save)}`, "save"]);
    else rows.push([`Add 1 more piece`, `save ${rs(S.saveTwo)}`, "hint"]);
    rows.push([district ? `Delivery to ${district}` : "Delivery", s.free ? "Free" : district ? rs(s.fee) : `${rs(Math.min(...fees))} to ${rs(Math.max(...fees))}`]);
    $("[data-sums]", bagD).innerHTML = rows.map(([a, b, c]) => `<div class="${c || ""}"><dt>${a}</dt><dd>${b}</dd></div>`).join("") +
      `<div class="sums__total"><dt>Total${district || s.free ? "" : " before delivery"}</dt><dd>${rs(s.total)}</dd></div>`;
    goBtn.textContent = view === "bag" ? "Checkout" : "Review my order";
    bagErr.textContent = "";
  }
  function setView(v) {
    view = v;
    $$(".bag__view", bagD).forEach(el => { el.hidden = el.dataset.view !== v; });
    paintBag();
    $(".bag__box", bagD).scrollTop = 0;
  }
  function openBag(v = "bag") { setView(v); openDialog(bagD); }
  bagBtn.addEventListener("click", () => { Snd.tick(); openBag("bag"); });
  bagD.addEventListener("click", e => {
    if (e.target.closest("[data-bag-close]")) { closeDialog(bagD); return; }
    if (e.target.closest("[data-to-bag]")) { Snd.tick(); setView("bag"); return; }
    const li = e.target.closest(".line"); if (!li) return;
    const i = +li.dataset.i;
    const q = e.target.closest("[data-lq]");
    if (q) { bag[i].qty = Math.max(1, Math.min(9, bag[i].qty + +q.dataset.lq)); Snd.tick(); saveBag(); paintCount(); paintBag(); return; }
    if (e.target.closest("[data-rm]")) {
      const gone = bag.splice(i, 1)[0]; Snd.tick(); saveBag(); paintCount(); paintBag();
      toast(`${PROD[gone.id].name} removed.`);
    }
  });
  districtSel.addEventListener("change", paintBag);
  form.addEventListener("input", () => { bagErr.textContent = ""; $$(".is-bad", form).forEach(el => el.classList.remove("is-bad")); });
  form.addEventListener("submit", e => { e.preventDefault(); goBtn.click(); });

  goBtn.addEventListener("click", () => {
    Snd.tick();
    if (view === "bag") { setView("details"); setTimeout(() => { const f = $$("input, textarea, select", form).find(x => !x.value && x.required); (f || form.elements.name).focus({ preventScroll: true }); }, 60); return; }
    const f = form.elements;
    const phone = f.phone.value.replace(/[^\d+]/g, "");
    const bad = [];
    if (!f.name.value.trim()) bad.push([f.name, "your name"]);
    if (phone.replace(/\D/g, "").length < 9) bad.push([f.phone, "a phone number"]);
    if (f.address.value.trim().length < 6) bad.push([f.address, "your address"]);
    if (!f.district.value) bad.push([f.district, "your district"]);
    if (bad.length) {
      bad.forEach(([el]) => el.classList.add("is-bad"));
      bagErr.textContent = `Please add ${bad.map(b => b[1]).join(", ").replace(/, ([^,]*)$/, " and $1")}.`;
      bad[0][0].focus(); return;
    }
    try { localStorage.setItem("lu-you", JSON.stringify({ name: f.name.value, phone: f.phone.value, address: f.address.value, district: f.district.value })); } catch (e) {}
    openReview();
  });

  /* =====================================================================================
     REVIEW and WHATSAPP
     ===================================================================================== */
  const rev = $(".review");
  function order() {
    const f = form.elements, s = sums(f.district.value);
    return { f, s, pay: f.pay.value, note: f.note.value.trim() };
  }
  let reviewMode = "bag";
  function openReview() {
    reviewMode = "bag";
    const { f, s, pay } = order();
    const rows = bag.map(l => [`${l.qty} × ${PROD[l.id].name}`, lineDesc(l) + (l.meas ? ` (${Object.entries(l.meas).map(([a, b]) => `${a} ${b}`).join(", ")} in)` : ""), rs(linePrice(l) * l.qty)]);
    if (s.save) rows.push(["Saving", "2 or more pieces", `− ${rs(s.save)}`]);
    rows.push(["Delivery", f.district.value, s.free ? "Free" : rs(s.fee)]);
    rows.push(["Payment", pay, ""]);
    rows.push(["To", `${f.name.value.trim()}, ${f.phone.value.trim()}, ${f.address.value.trim().replace(/\s*\n\s*/g, ", ")}`, ""]);
    $(".review__rows", rev).innerHTML = rows.map(([a, b, c], i) => `<div class="review__row" style="--i:${i}"><dt>${esc(a)}</dt><dd>${esc(b)}</dd><dd class="review__amt">${esc(c)}</dd></div>`).join("");
    $("[data-review-total]", rev).textContent = rs(s.total);
    $("[data-review-note]", rev).textContent = pay === "Bank transfer" ? S.bank : "Pay the rider in cash when your parcel arrives.";
    openDialog(rev);
  }
  function message() {
    const { f, s, pay, note } = order();
    const L = [`Hello ${S.name}, I'd like to order:`, ""];
    bag.forEach((l, i) => {
      const p = PROD[l.id];
      L.push(`${i + 1}. ${p.name}, ${lineDesc(l)}, x${l.qty} = ${rs(linePrice(l) * l.qty)}`);
      if (l.meas) L.push(`   My measurements (inches): ${Object.entries(l.meas).map(([a, b]) => `${a} ${b}`).join(", ")}`);
    });
    L.push("", `Items: ${rs(s.items)}`);
    if (s.save) L.push(`Buy 2 saving: -${rs(s.save)}`);
    L.push(`Delivery (${f.district.value}): ${s.free ? "Free" : rs(s.fee)}`, `Total: ${rs(s.total)}`, `Payment: ${pay}`, "",
      `Name: ${f.name.value.trim()}`, `Phone: ${f.phone.value.trim()}`, `Address: ${f.address.value.trim().replace(/\s*\n\s*/g, ", ")}, ${f.district.value}`);
    if (note) L.push(`Note: ${note}`);
    return L.join("\n");
  }
  rev.addEventListener("click", e => {
    if (e.target.closest("[data-review-close]")) { closeDialog(rev); return; }
    if (e.target.closest("[data-review-send]")) {
      Snd.chime();
      const custom = reviewMode === "custom";
      window.open(waLink(custom ? customMessage() : message()), "_blank", "noopener");
      closeDialog(rev); if (!custom) closeDialog(bagD);
      toast(custom && cu.modes.photo ? "WhatsApp is opening. Press send, then send your photo." : "WhatsApp is opening with your order. Press send there.");
    }
  });

  /* =====================================================================================
     MADE FOR YOU: custom order
     ===================================================================================== */
  const C = S.custom;
  const cuBox = $("#custom");
  const cu = { type: null, modes: { ours: false, describe: false, photo: false }, ours: null, neck: "", sleeve: "", length: "", fabric: "", own: false, size: "", occasion: "", qty: 1 };
  const chip = (val, label, small) => `<button type="button" class="chip" data-v="${esc(val)}" aria-pressed="false">${esc(label)}${small ? ` <small>${esc(small)}</small>` : ""}</button>`;
  $("[data-c-type]", cuBox).innerHTML = C.types.map((t, i) => chip(i, t.name, "from " + rs(t.from))).join("");
  $('[data-c-pick="neck"]', cuBox).innerHTML = C.necklines.map(x => chip(x, x)).join("");
  $('[data-c-pick="sleeve"]', cuBox).innerHTML = C.sleeves.map(x => chip(x, x)).join("");
  $('[data-c-pick="length"]', cuBox).innerHTML = C.lengths.map(x => chip(x, x)).join("");
  $("[data-c-fabric]", cuBox).innerHTML = C.fabrics.map(x => chip(x, x)).join("");
  $("[data-c-size]", cuBox).innerHTML = S.sizes.map(x => chip(x, x)).join("") + chip("measure", "My measurements");
  $("[data-c-occasion]", cuBox).innerHTML = C.occasions.map(x => chip(x, x)).join("");
  $("[data-c-mini]", cuBox).innerHTML = S.products.map(p => `<button type="button" data-p="${p.id}" aria-pressed="false" aria-label="${esc(p.name)}"><img src="${pic(p.colours[0].photos[0])}" alt="" width="760" height="950" loading="lazy" decoding="async"><span>${esc(p.name)}</span></button>`).join("");
  const dateIn = $("#c-date", cuBox);
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  dateIn.min = iso(today);
  const nice = v => new Date(v + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const cuMeas = () => { const m = {}; $$("[data-cm]", cuBox).forEach(i => { const v = i.value.trim(); if (v) m[i.dataset.cm] = v; }); return m; };
  const typeFor = p => ({ "Frocks": 0, "Kurtis & sets": 1, "Tops": 2, "Party wear": 4 }[p.cat]);
  function cuPrice() {
    if (cu.type == null && !cu.ours) return 0;
    const t = C.types[cu.type ?? typeFor(PROD[cu.ours])];
    let each = cu.own ? t.stitchOnly : t.from;
    if (cu.ours && !cu.own) each = Math.max(each, PROD[cu.ours].price + S.stitchExtra);
    return each * cu.qty;
  }
  function designText() {
    const d = [];
    if (cu.modes.ours && cu.ours) d.push(`like your ${PROD[cu.ours].name}`);
    if (cu.modes.describe) { const bits = [cu.neck && (/neck|Collar/.test(cu.neck) ? cu.neck : cu.neck + " neck"), cu.sleeve && cu.sleeve + " sleeves", cu.length && cu.length + " length"].filter(Boolean); if (bits.length) d.push(bits.join(", ")); }
    if (cu.modes.photo) d.push("photo to follow on WhatsApp");
    return d.join("; ");
  }
  function cuRows() {
    const r = [];
    if (cu.type != null) r.push(["Make", C.types[cu.type].name]);
    const d = designText(); if (d) r.push(["Design", d]);
    const idea = $("#c-idea", cuBox).value.trim(); if (cu.modes.describe && idea) r.push(["Notes", idea]);
    const col = $("#c-colour", cuBox).value.trim();
    const fab = [cu.own ? "My own fabric" : cu.fabric, col].filter(Boolean).join(", "); if (fab) r.push(["Fabric", fab]);
    if (cu.size === "measure") { const m = cuMeas(); r.push(["Size", Object.keys(m).length ? Object.entries(m).map(([a, b]) => `${a} ${b}`).join(", ") + " in" : "My measurements"]); }
    else if (cu.size) r.push(["Size", cu.size]);
    const when = [cu.occasion, dateIn.value && "by " + nice(dateIn.value)].filter(Boolean).join(", "); if (when) r.push(["For", when]);
    if (cu.qty > 1) r.push(["How many", String(cu.qty)]);
    return r;
  }
  function paintCustom() {
    $$("[data-c-type] .chip", cuBox).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.v === cu.type)));
    $$("[data-mode]", cuBox).forEach(b => b.setAttribute("aria-pressed", String(cu.modes[b.dataset.mode])));
    $("[data-c-ours]", cuBox).hidden = !cu.modes.ours;
    $("[data-c-describe]", cuBox).hidden = !cu.modes.describe;
    $("[data-c-photo]", cuBox).hidden = !cu.modes.photo;
    $$("[data-c-mini] button", cuBox).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.p === cu.ours)));
    ["neck", "sleeve", "length"].forEach(k => $$(`[data-c-pick="${k}"] .chip`, cuBox).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === cu[k]))));
    $$("[data-c-fabric] .chip", cuBox).forEach(b => { b.setAttribute("aria-pressed", String(!cu.own && b.dataset.v === cu.fabric)); b.disabled = cu.own; });
    $$("[data-c-size] .chip", cuBox).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === cu.size)));
    $("[data-c-meas]", cuBox).hidden = cu.size !== "measure";
    $$("[data-c-occasion] .chip", cuBox).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === cu.occasion)));
    $("[data-c-qty]", cuBox).textContent = cu.qty;
    // date hint
    const hint = $("[data-c-datehint]", cuBox);
    if (dateIn.value) {
      const days = Math.round((new Date(dateIn.value + "T00:00") - today) / 864e5);
      hint.textContent = days < C.leadDays ? `That is in ${days} day${days === 1 ? "" : "s"}. We usually need ${C.leadDays} days, so we will tell you on WhatsApp if we can do it in time.` : `Good, that gives us ${days} days.`;
      hint.classList.toggle("is-warn", days < C.leadDays);
    } else { hint.textContent = `We need about ${C.leadDays} days to make it, plus delivery.`; hint.classList.remove("is-warn"); }
    const rows = cuRows();
    $("[data-c-rows]", cuBox).innerHTML = rows.length ? rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("") : `<p class="cus__empty">Pick what to make and how it should look. Your choices show here.</p>`;
    const price = cuPrice();
    $("[data-c-total]", cuBox).textContent = price ? rs(price) : "Rs —";
    $("[data-c-err]", cuBox).textContent = "";
  }
  cuBox.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || !cuBox.contains(b)) return;
    const grp = b.closest("[data-c-type], [data-c-pick], [data-c-fabric], [data-c-size], [data-c-occasion]");
    if (b.dataset.mode) { const m = b.dataset.mode; cu.modes[m] = !cu.modes[m]; if (m === "ours" && !cu.modes.ours) cu.ours = null; }
    else if (b.dataset.p) { cu.ours = cu.ours === b.dataset.p ? null : b.dataset.p; if (cu.ours && cu.type == null) cu.type = typeFor(PROD[cu.ours]); }
    else if (b.dataset.cq) cu.qty = Math.max(1, Math.min(20, cu.qty + +b.dataset.cq));
    else if (grp && b.classList.contains("chip")) {
      const v = b.dataset.v;
      if (grp.matches("[data-c-type]")) cu.type = +v;
      else if (grp.matches("[data-c-pick]")) { const k = grp.dataset.cPick; cu[k] = cu[k] === v ? "" : v; }
      else if (grp.matches("[data-c-fabric]")) cu.fabric = cu.fabric === v ? "" : v;
      else if (grp.matches("[data-c-size]")) { cu.size = v; if (v === "measure") setTimeout(() => $("[data-cm]", cuBox).focus({ preventScroll: true }), 30); }
      else if (grp.matches("[data-c-occasion]")) cu.occasion = cu.occasion === v ? "" : v;
    } else if (!b.matches("[data-c-send]")) return;
    if (b.matches("[data-c-send]")) { sendCustom(); return; }
    Snd.tick(); paintCustom();
  });
  $("[data-c-own]", cuBox).addEventListener("change", e => { cu.own = e.target.checked; Snd.tick(); paintCustom(); });
  cuBox.addEventListener("input", e => { if (e.target.matches("textarea, input:not([type=checkbox])")) paintCustom(); });
  try { const y = JSON.parse(localStorage.getItem("lu-you") || "{}"); if (y.name) $("#cu-name").value = y.name; if (y.phone) $("#cu-phone").value = y.phone; } catch (e) {}

  function sendCustom() {
    Snd.tick();
    const err = msg => { $("[data-c-err]", cuBox).textContent = msg; return false; };
    const name = $("#cu-name").value.trim(), phone = $("#cu-phone").value.trim();
    const m = cuMeas();
    const ok = cu.type == null ? err("Choose what we should make.")
      : !cu.modes.ours && !cu.modes.describe && !cu.modes.photo ? err("Choose how it should look: one of ours, a description or a photo.")
      : cu.modes.ours && !cu.ours ? err("Tap the piece you like from our designs.")
      : cu.modes.describe && !cu.neck && !cu.sleeve && !cu.length && !$("#c-idea").value.trim() ? err("Tell us a little about the design: neckline, sleeves, length or a note.")
      : !cu.size ? err("Choose your size or add your measurements.")
      : cu.size === "measure" && (!m.bust || !m.waist) ? err("Add at least your bust and waist.")
      : !name ? err("Add your name.")
      : phone.replace(/\D/g, "").length < 9 ? err("Add a phone number we can reach you on.") : true;
    if (!ok) return;
    try { const y = JSON.parse(localStorage.getItem("lu-you") || "{}"); y.name = name; y.phone = phone; localStorage.setItem("lu-you", JSON.stringify(y)); } catch (e) {}
    reviewMode = "custom";
    const rows = [...cuRows(), ["Contact", `${name}, ${phone}`]];
    $(".review__rows", rev).innerHTML = rows.map(([a, b], i) => `<div class="review__row" style="--i:${i}"><dt>${esc(a)}</dt><dd>${esc(b)}</dd><dd class="review__amt"></dd></div>`).join("");
    $("[data-review-total]", rev).textContent = "from " + rs(cuPrice());
    $("[data-review-note]", rev).textContent = "We confirm the final price and date on WhatsApp before we cut the fabric." + (cu.modes.photo ? " Send your photo in the chat right after." : "");
    openDialog(rev);
  }
  function customMessage() {
    const L = [`Hello ${S.name}, I'd like something made for me:`, ""];
    cuRows().forEach(([a, b]) => L.push(`${a}: ${b}`));
    L.push(`Starting price: ${rs(cuPrice())}`, "", `Name: ${$("#cu-name").value.trim()}`, `Phone: ${$("#cu-phone").value.trim()}`);
    if (cu.modes.photo) L.push("", "📷 I'll send my design photo next.");
    return L.join("\n");
  }
  paintCustom();
  window.__lunara = { customMessage, message, sums: () => sums(form.elements.district.value), bag: () => bag };
})();
