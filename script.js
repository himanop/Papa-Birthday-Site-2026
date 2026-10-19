// ---------- Helpers ----------
function fillPhoto(el, src, label) {
  if (src) {
    el.innerHTML = `<img src="${src}" alt="${label}">`;
  } else {
    el.classList.add("placeholder");
    el.innerHTML = `<span class="ph-icon">📷</span><span class="ph-label">${label}</span>`;
  }
}

// ---------- Hero ----------
fillPhoto(document.getElementById("hero-photo"), HERO_PHOTO, "Papa's photo");

// ---------- Gallery ----------
function makeTile(m, i, container) {
  const btn = document.createElement("button");
  btn.className = "tile";
  btn.setAttribute("aria-label", `Open message: ${m.title}`);
  const frame = document.createElement("div");
  frame.className = "tile-photo";
  if (!m.photo && m.envelope) {
    frame.classList.add("envelope");
    frame.innerHTML = `<span class="env-icon">${m.envelope}</span><span class="env-title"></span><span class="env-sub">Sealed with love</span>`;
    frame.querySelector(".env-title").textContent = m.title;
  } else {
    fillPhoto(frame, m.photo, `Photo ${i + 1}`);
  }
  if (m.coverFocus && frame.firstElementChild) frame.firstElementChild.style.objectPosition = m.coverFocus;
  if (m.coverFit && frame.firstElementChild) frame.firstElementChild.style.objectFit = m.coverFit;
  if (m.coverBg) frame.style.background = m.coverBg;
  btn.appendChild(frame);
  btn.insertAdjacentHTML("beforeend", `<span class="tile-hint">💌 Tap for a note</span>`);
  btn.addEventListener("click", () => openModal(m, i));
  container.appendChild(btn);
  return btn;
}
const gallery = document.getElementById("gallery");
MEMORIES.forEach((m, i) => makeTile(m, i, gallery));

// ---------- Surprise drop-down ----------
(function surprise() {
  if (typeof SURPRISE === "undefined" || !SURPRISE) return;
  const toggle = document.getElementById("surprise-toggle");
  const panel = document.getElementById("surprise-panel");
  const tile = makeTile(SURPRISE, MEMORIES.length, document.getElementById("surprise-gallery"));
  tile.classList.add("surprise-tile");
  let celebrated = false;

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("open", open);
    panel.inert = !open;
    if (open) {
      setTimeout(() => panel.scrollIntoView({ behavior: "smooth", block: "center" }), 250);
      if (!celebrated) { celebrated = true; launchConfetti(); }
    }
  });
})();

// ---------- Modal ----------
const modal = document.getElementById("modal");
const modalPhoto = document.getElementById("modal-photo");

function openModal(m, i) {
  const card = modal.querySelector(".modal-card");
  if (m.popup && m.popup.length) {
    modalPhoto.className = m.popupStack ? "modal-photos stack" : "modal-photos";
    const photos = m.popup.map((p) => (typeof p === "string" ? { src: p } : p));
    modalPhoto.innerHTML = photos
      .map((p, n) => `<div class="modal-photos-item"><img src="${p.src}" alt="${m.title}, photo ${n + 1}"></div>`)
      .join("");
    if (m.popupShape) {
      modalPhoto.classList.add("same-shape");
      // Same crop shape for every photo, side by side at equal size.
      modalPhoto.querySelectorAll(".modal-photos-item").forEach((item, n) => {
        item.style.aspectRatio = m.popupShape;
        const img = item.querySelector("img");
        img.style.height = "100%";
        img.style.objectFit = "cover";
        if (photos[n].focus) img.style.objectPosition = photos[n].focus;
      });
    } else {
      // Size each photo by its shape so they line up at the same height, uncropped.
      modalPhoto.querySelectorAll("img").forEach((img) => {
        const fit = () => { img.parentElement.style.flexGrow = img.naturalWidth / img.naturalHeight; };
        img.complete ? fit() : img.addEventListener("load", fit, { once: true });
      });
    }
    card.classList.toggle("wide", m.popup.length > 1);
  } else if (!m.photo && m.envelope) {
    modalPhoto.className = "modal-envelope";
    modalPhoto.textContent = m.envelope;
    card.classList.remove("wide");
  } else {
    modalPhoto.className = "modal-photo";
    fillPhoto(modalPhoto, m.photo, `Photo ${i + 1}`);
    card.classList.remove("wide");
  }
  document.getElementById("modal-title").textContent = m.title;
  const msgBox = document.getElementById("modal-message");
  msgBox.innerHTML = "";
  const notes = m.messages || [{ text: m.message }];
  const blocks = notes.map((note) => {
    const block = document.createElement("blockquote");
    block.className = "note";
    const text = document.createElement("p");
    block.appendChild(text);
    let from = null;
    if (note.from || note.signoff) {
      from = document.createElement("cite");
      from.textContent = note.signoff || `— ${note.from}`;
      block.appendChild(from);
    }
    msgBox.appendChild(block);
    return { text, from, full: note.text };
  });
  typeNotes(blocks);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("modal-close").focus();
}
// ---------- Typing effect for messages ----------
let typingRun = 0; // bumps on every open/close so an old animation stops

function splitChars(str) {
  // Keep emoji like ❤️ in one piece
  if (window.Intl && Intl.Segmenter) {
    return [...new Intl.Segmenter().segment(str)].map((s) => s.segment);
  }
  return Array.from(str);
}

async function typeNotes(blocks) {
  const run = ++typingRun;
  const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Lay out every note at full size first (untyped text is invisible),
  // so the pop-up doesn't jump around while typing.
  const parts = blocks.map(({ text, from, full }) => {
    text.innerHTML =
      `<span class="sr-only"></span><span class="typed" aria-hidden="true"></span>` +
      `<span class="caret" aria-hidden="true"></span><span class="untyped" aria-hidden="true"></span>`;
    const [sr, typed, caret, untyped] = text.children;
    sr.textContent = full;
    untyped.textContent = full;
    caret.hidden = true;
    if (from) from.classList.add("pending");
    return { typed, caret, untyped, from, chars: splitChars(full) };
  });

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let skip = instant;
  const msgBox = document.getElementById("modal-message");
  msgBox.onclick = () => { skip = true; }; // tap the message to show it all at once

  // Long messages: scroll the pop-up along with the typing,
  // unless the reader scrolls on their own.
  const card = modal.querySelector(".modal-card");
  card.scrollTop = 0;
  let follow = true;
  card.onwheel = card.ontouchmove = () => { follow = false; };
  const keepInView = (caret) => {
    if (!follow) return;
    const over = caret.getBoundingClientRect().bottom - (card.getBoundingClientRect().bottom - 40);
    if (over > 0) card.scrollTop += over;
  };

  for (const p of parts) {
    if (run !== typingRun) return;
    p.caret.hidden = false;
    // Short notes type at a relaxed pace; long ones speed up to finish in ~7s.
    const delay = Math.min(45, 7000 / p.chars.length);
    for (let n = 1; n <= p.chars.length; n++) {
      if (run !== typingRun) return;
      if (skip) n = p.chars.length;
      p.typed.textContent = p.chars.slice(0, n).join("");
      p.untyped.textContent = p.chars.slice(n).join("");
      if (!skip) keepInView(p.caret);
      if (n < p.chars.length) {
        const ch = p.chars[n - 1];
        await wait(/[.!?,]/.test(ch) ? delay * 6 : delay);
      }
    }
    p.caret.hidden = true;
    if (p.from) p.from.classList.remove("pending");
    if (!skip) await wait(350);
  }
}

function closeModal() {
  typingRun++;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ---------- Background music ----------
(function music() {
  if (typeof SONG === "undefined" || !SONG) return;

  const audio = new Audio(encodeURI(SONG));
  audio.loop = true;
  audio.volume = 0.6;

  const btn = document.getElementById("music-toggle");
  const icon = btn.querySelector(".music-icon");
  const label = btn.querySelector(".music-label");
  btn.hidden = false;

  let userPaused = false;

  function render() {
    const playing = !audio.paused;
    btn.classList.toggle("playing", playing);
    icon.textContent = playing ? "🎵" : "🔇";
    label.textContent = playing ? "Music on" : "Play music";
    btn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }
  audio.addEventListener("play", render);
  audio.addEventListener("pause", render);

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused) { userPaused = false; audio.play(); }
    else { userPaused = true; audio.pause(); }
  });

  // Browsers often block sound until the visitor interacts with the page,
  // so try right away, then start on the first tap / click / key press.
  function startOnInteraction(e) {
    if (btn.contains(e.target)) return; // the button's own click handles it
    if (audio.paused && !userPaused) audio.play().catch(() => {});
    ["pointerdown", "keydown", "touchstart"].forEach(ev =>
      document.removeEventListener(ev, startOnInteraction));
  }
  audio.play().catch(() => {
    ["pointerdown", "keydown", "touchstart"].forEach(ev =>
      document.addEventListener(ev, startOnInteraction));
  });
  render();
})();

// ---------- Confetti (runs on every load / refresh, and on the surprise) ----------
function launchConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.getElementById("confetti");
  canvas.style.display = "block";
  const ctx = canvas.getContext("2d");
  const colors = ["#f4b400", "#e8505b", "#3b82f6", "#10b981", "#a855f7", "#f97316"];
  let w, h;
  function resize() {
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const pieces = Array.from({ length: 180 }, () => ({
    x: Math.random() * w,
    y: -20 - Math.random() * h,          // stagger so they rain in
    size: 6 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 2 + Math.random() * 3,
    vx: -1 + Math.random() * 2,
    rot: Math.random() * Math.PI,
    vr: -0.1 + Math.random() * 0.2,
    sway: Math.random() * Math.PI * 2,
    round: Math.random() < 0.3,
  }));

  function frame() {
    ctx.clearRect(0, 0, w, h);
    let alive = false;
    for (const p of pieces) {
      p.sway += 0.05;
      p.x += p.vx + Math.sin(p.sway) * 0.8;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y < h + 20) alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath(); ctx.arc(0, 0, p.size / 2.5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    }
    if (alive) requestAnimationFrame(frame);
    else { window.removeEventListener("resize", resize); canvas.style.display = "none"; }
  }
  requestAnimationFrame(frame);
}
launchConfetti();
