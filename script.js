/* ==========================================================================
   A little digital home — script.js
   --------------------------------------------------------------------------
   1. CONTENT   all personal text, photos and letters  (✎ EDIT THIS PART)
   2. Utilities
   3. Pointer + Laser
   4. Sound     synthesised with WebAudio, no audio files needed
   5. Fx        hearts, paw prints, "z z z", falling decorations
   6. Cat       layered SVG puppet: springs -> poses -> states -> behaviours
   7. Pages     navigation and rendering of every section
   8. Input     clicks, petting, keyboard, activity
   9. Boot
   ========================================================================== */
(() => {
'use strict';

/* ==========================================================================
   1. CONTENT  ✎
   Everything the visitor reads lives here. Use {him} and {catName} anywhere
   in the text to insert those two values.
   Memories photos can set a square crop position and zoom.
   ========================================================================== */
const DATE_PHOTOS = [
  { photo: "assets/1st date.jpeg", alt: "Our first-date mirror selfie", position: "center top", caption: "10/10 First Date" },
  { photo: "assets/hold-hands.jpeg", alt: "Holding hands and painting fingernails black", caption: "First time holding hands!" },
  { photo: "assets/2nd-date.jpeg", alt: "Our second-date mirror selfie with two peace signs", position: "center 30%", caption: "2nd date was even more fun!" },
];

function memoryPhotos(folder, photos) {
  return photos.map(([filename, position, zoom]) => ({
    photo: `assets/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`,
    position,
    zoom,
  }));
}

const CONTENT = {
  him: "my love",                 // ✎ his name or nickname
  from: "Me",                     // ✎ how you sign things
  catName: "Soot",                // ✎ the cat's name
  sleepAfterMs: 28000,            // how long before the cat dozes off

  intro: {
    lines: [
      "Oh! Who’s this?",
      "You look familiar! Are you Daffa?",
      "You’re just as charming as Naufy said you’d be.",
      "He couldn’t stop talking about how perfect you are in his eyes, you know?",
      "So then, tell me…",
    ],
  },

  home: {
    question: "Do you love Naufy?",
    yesLabels: ["Yes", "Yes!", "Big yes!", "Mega yes!", "GIANT YES", "YES × 100"],
    noReplies: [
      "You're mean!",
      "Are you sure?!",
      "My tiny heart!",
      "I demand a recount!",
      "I'm telling the other cats.",
      "I had a whole speech ready.",
      "Have you seen this face?",
      "I'm taking this personally.",
      "Hang on, I need to sigh.",
      "Not even a little bit?",
    ],
  },

  story: {
    message: "Do you still remember? You made me so happy that day. I finally got to hangout with you. Someone i had a crush for so long.",
    // Replace these paths and alt descriptions with your own first-date photos.
    photos: DATE_PHOTOS,
  },

  memories: {
    title: "The moments kept",
    intro: "They’re all so meaningful to me, and I cherish every single one of them.",
    // Each envelope holds photos and a separate note in paragraphs.
    items: [
      { title: "Our first date", date: "13 November 2026", photos: DATE_PHOTOS.slice(0, 2), paragraphs: [
        "I’d liked you for so long. Finally getting to spend time with you in person made me so happy.",
        "I keep coming back to the photo of our hands. Holding yours for the first time is one of my favorite parts of that day.",
      ] },
      { title: "Another Great Date!", photos: [
        DATE_PHOTOS[2],
        ...memoryPhotos("2nddate", [
          ["WhatsApp Image 2026-12-11 at 00.17.34.jpeg", "62% 29%", 1.85],
          ["WhatsApp Image 2026-12-11 at 00.17.36.jpeg", "60% 22%", 1.85],
          ["WhatsApp Image 2026-12-11 at 00.17.42.jpeg", "60% 22%", 1.85],
          ["WhatsApp Image 2026-12-11 at 00.17.44.jpeg", "41% 45%", 1.2],
        ]),
      ], paragraphs: [
        "I never expected you to enjoy our first date, and you just ask me to play again with you, i got soo freakin' excited!",
        "And like the way we got an upgrade to the most expensive room?? for the whole half of the day? that was amazing",
      ] },
      { title: "Another PS Date", photos: memoryPhotos("anotherpsdate", [
        ["dqwdq.jpeg", "55% 20%", 1.25],
        ["qdwqd.jpeg", "55% 18%", 1.25],
        ["wqdqdw.jpeg", "55% 18%", 1.25],
      ]), paragraphs: [
        "I guess this is our thing now. Playing games and laughing together, then locking in when things get serious. I love that!",
        "One day I'll beat you in Naruto! But until then, I hope you keep enjoying all our dates as much as I do.",
      ] },
      { title: "That one Random day", photos: memoryPhotos("iflsdate", [
        ["ads.jpeg", "50% 85%"],
        ["adssad.jpeg", "50% 85%"],
        ["sadasd.jpeg", "90% 50%"],
        ["sasa.jpeg", "85% 50%"],
        ["ssdsd.jpeg", "50% 50%"],
        ["WhatsApp Image 2026-12-11 at 00.17.44a.jpeg", "50% 90%"],
      ]), paragraphs: [
        "I was so scared to go up and meet you at IFLS. I thought your friends would feel so uncomfortable meeting me haha.",
        "But thank God I actually came over. That's when you introduced me to Limbus and yapped all day about the story. I loved listening to every single bit of it. Seeing you so passionate makes me love you even more <3",
      ] },
      { title: "Movie date", photos: memoryPhotos("moviedate", [
        ["dadas.jpeg", "33% 50%"],
        ["dqdqqqq.jpeg", "45% 50%"],
        ["qdqqdqqq.jpeg", "50% 50%"],
        ["WhatsApp Image 2026-12-11 at 00.18.07.jpeg", "52% 50%"],
      ]), paragraphs: [
        "I was so sad when you kept watching The Hunger Games without me! :((",
        "Oh well, that whole series was so fun! I'm glad I watched it with you... I hope we can find another series to bond over~",
        "And when we went to the movies... to tell you the truth, I wanted to hold your hand so bad!! But I got too embarrassed and didn't do it lol!!",
      ] },
      { title: "Photobox", photos: memoryPhotos("photobox", [
        ["dqdqd.jpeg", "49% 42%", 1.4],
        ["qdqw.jpeg", "49% 42%", 1.4],
        ["qwdqd.jpeg", "49% 42%", 1.4],
        ["qwdwdw.jpeg", "49% 42%", 1.4],
      ]), paragraphs: [
        "I love taking pictures! I was so scared I'd make you uncomfortable if I asked you to take pics with me. Like, I don't know, was it too soon? But then you asked if we could go take pictures together. I hope you know how happy that made me.",
        "I'm usually the one asking my friends to go to the photobox and stuff. For the first time, someone else was excited to take pictures with me... and it was you who asked. It means a lot to me...",
      ] },
      { title: "Unexpected way to feel loved!", photos: memoryPhotos("starpin", [
        ["qdqwd.jpeg"],
        ["qwd.jpeg"],
        ["wqdqd.jpeg"],
      ]), paragraphs: [
        "Little things like having matching stuff and seeing you use the things I give you mean a lot to me... the way you wear that star pin everywhere... I've never felt so seen and loved.",
        "Maybe it seems like nothing to you, but seeing you wear it makes me feel so special... thank you....",
      ] },
    ],
  },

  letters: {
    title: "The moment I knew",
    closing: "Somehow, these two moments were how I knew you were the perfect person for me.",
    clips: [
      {
        caption: "Playing games and laughing while being dumb!!",
        file: "WhatsApp Video 2026-12-11 at 00.17.32.mp4",
        poster: "game-night-poster.jpg",
      },
      {
        caption: "The way you handle the cat with such care",
        file: "WhatsApp Video 2026-12-11 at 00.17.33.mp4",
        poster: "little-cat-poster.jpg",
        portrait: true,
      },
    ],
  },

  surprise: {
    title: "One last thing",
    hint: "Click or tap near Soot’s paws. You can also tap the paw print to place the laser. Five catches unlock the letter.",
    catches: 5,
    progressText: "{n} of {total} caught",
    doneText: "5 of 5 caught",
    letter: {
      title: "For Daffa",
      // Add the letter here, one string per paragraph.
      paragraphs: [
        "For this whole month, I've been so happy and glad to have met you. I appreciate every single moment we have together. I hope to always be there when you need me, and I hope you can always be here when I need you. I'm glad to be able to call you my home, someone I can go to when I need rest and cheering up.",
        "I'm glad you don't mind me coming over and just sitting in silence. I'm glad you're excited about dates and all that! And I'm just so glad to have you as mine, Daffu...",
        "I'm sorry if there are moments when I make you feel annoyed. I know I can be a lot sometimes. In truth, I have really bad anxiety, but I'm trying to work on it, I promise. But if I can be honest, I'm not that anxious when I'm with you because I just feel like I’m completely safe with you, like I can finally let my guard down. It's more that sometimes I feel like I've done something wrong or that I'm being too much, and I just end up overthinking stupid little things. I'm sorry if I do that. Sometimes I need validation to keep myself calm. I'm scared to ask for it, but somehow, you always give me so much reassurance. I feel so calm when I'm with you.",
        "Thank you so much. You telling your friends about me makes me feel so much happier and safer. You're not secretive about any of this, about dating me, and genuinely, it makes me see you as someone who's proud and happy to be dating me. It makes me feel so special.",
        "You never fail to make me feel seen, loved, special, and just arghhh! Everything about you always makes me feel all warm inside... I honestly don't even know what to do with myself sometimes!",
        "I sometimes catch myself smiling at little things about you, about... us.",
        `I still remember when you said you were infinitely proud of me, and I said I wanted you to be even more proud, and you went, "Sooo ∞+1?" I was so confused, but when I finally got it, I just felt so... damn happy, dude.`,
        "I don't know what else to say other than thank you for being here for me.",
        "I hope I can truly be your best boyfriend.",
        "I love you, Daffu. ♡",
      ],
      sign: "",
    },
  },

  secretPrint: {
    title: "You found the secret paw print!",
    paragraphs: [
      "Only the nosiest cats (and the most curious boyfriends) find this one.",
      "Fun fact: every time I see a black cat, I think of you.",
      "Huh? Actually, I think I just think of you every time.",
    ],
    sign: "(˶˃ ᵕ ˂˶)",
  },

  catSays: {
    hello: "Hello, {him}!",
    miss: "mrrp?",
    pet: "prrrr",
    sound: "sound on",
    sleepy: "zzz",
    wake: "mrrp!",
  },
};

/* ==========================================================================
   2. UTILITIES
   ========================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const getPath = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
const fmt = (s, extra = {}) => String(s).replace(/\{(\w+)\}/g, (m, k) => (extra[k] ?? CONTENT[k] ?? m));

const rmQuery = matchMedia('(prefers-reduced-motion: reduce)');
let REDUCED = rmQuery.matches;
rmQuery.addEventListener && rmQuery.addEventListener('change', (e) => { REDUCED = e.matches; });

const store = {
  get(k) { try { return localStorage.getItem('soot.' + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('soot.' + k, v); } catch (e) { /* private mode */ } },
};

function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [n, v] of Object.entries(attrs)) {
    if (v === false || v == null) continue;
    if (n === 'class') e.className = v;
    else if (n === 'text') e.textContent = v;
    else e.setAttribute(n, v === true ? '' : v);
  }
  kids.flat().forEach((c) => { if (c != null && c !== false) e.append(c); });
  return e;
}
function svgIcon(id, cls = '') {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="ic ${cls}" viewBox="0 0 32 32" aria-hidden="true"><use href="#${id}"/></svg>`;
  return t.content.firstElementChild;
}

/* ==========================================================================
   3. POINTER + LASER
   ========================================================================== */
const ptr = { x: innerWidth / 2, y: innerHeight * 0.4, px: innerWidth / 2, py: innerHeight * 0.4, speed: 0, seen: false, lastMove: 0, visible: false, type: 'mouse' };

const Laser = (() => {
  const el = $('#laser');
  let caught = false, hideT = 0, touchT = 0, shown = false, placed = null;
  return {
    update(now) {
      const point = placed || ptr;
      const on = (Boolean(placed) || ptr.visible) && !caught;
      if (on !== shown) { shown = on; el.classList.toggle('on', on); }
      const t = now / 1000;
      const j = REDUCED ? 0 : 0.7;   // tiny hand tremor, like a real laser pointer
      const jx = (Math.sin(t * 23) + Math.sin(t * 37.3)) * 0.5 * j;
      const jy = (Math.sin(t * 29.1) + Math.sin(t * 41)) * 0.5 * j;
      el.style.transform = `translate(${(point.x + jx).toFixed(1)}px, ${(point.y + jy).toFixed(1)}px)`;
    },
    place(x, y) { clearTimeout(hideT); caught = false; placed = { x, y }; },
    clearPlacement() { placed = null; },
    hide(ms) { caught = true; clearTimeout(hideT); hideT = setTimeout(() => { caught = false; }, ms); },
    touchEnd() { clearTimeout(touchT); touchT = setTimeout(() => { if (ptr.type !== 'mouse') ptr.visible = false; }, 1500); },
  };
})();

/* ==========================================================================
   4. SOUND  (background music and synthesised effects)
   ========================================================================== */
const Sound = (() => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  const music = $('#backgroundMusic');
  let ctx = null, master = null, on = true, noise = null, brown = null, purrNodes = null;
  let pendingSound = null;
  const ready = () => on && ctx?.state === 'running';
  const ensure = () => {
    if (!ctx) {
      if (!Audio) return false;
      try { ctx = new Audio(); } catch { return false; }
      master = ctx.createGain(); master.gain.value = 0.7; master.connect(ctx.destination);
      const n = ctx.sampleRate * 2;
      noise = ctx.createBuffer(1, n, ctx.sampleRate);
      brown = ctx.createBuffer(1, n, ctx.sampleRate);
      const a = noise.getChannelData(0), b = brown.getChannelData(0);
      let last = 0;
      for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; a[i] = w; last = (last + 0.02 * w) / 1.02; b[i] = last * 3.5; }
      ctx.addEventListener('statechange', () => {
        if (!ready()) return;
        const pending = pendingSound;
        pendingSound = null;
        if (pending && performance.now() - pending.at < 450) pending.effect(ctx.currentTime);
      });
    }
    return true;
  };
  const playMusic = () => {
    if (on && music.paused) music.play().catch(() => {});
  };
  const resume = () => {
    if (!on) return;
    if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
    playMusic();
  };
  const play = (effect) => {
    if (!on || !ctx) return;
    if (ready()) {
      pendingSound = null;
      effect(ctx.currentTime);
    } else {
      pendingSound = { effect, at: performance.now() };
    }
  };
  const env = (g, t, atk, peak, dec) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t + atk + dec);
  };
  const burst = (t, dur, type, freq, peak, q = 1) => {
    const s = ctx.createBufferSource(); s.buffer = noise;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); env(g, t, 0.005, peak, dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t, rand(0, 1), dur + 0.05);
  };
  const tone = (t, freq, dur, peak, type = 'sine') => {
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = ctx.createGain(); env(g, t, 0.01, peak, dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  };
  const voice = (t, f0, f1, f2, dur, peak) => {
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(f0, t);
    o.frequency.linearRampToValueAtTime(f1, t + dur * 0.25);
    o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 3.5;
    f.frequency.setValueAtTime(900, t);
    f.frequency.linearRampToValueAtTime(2100, t + dur * 0.28);
    f.frequency.linearRampToValueAtTime(1100, t + dur * 0.9);
    const g = ctx.createGain(); env(g, t, 0.06, peak, dur);
    o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.1);
  };
  return {
    get ready() { return ready(); },
    init() {
      ensure();
      music.volume = 0.26;
      playMusic();
      return on;
    },
    unlock(event) {
      if (!event.isTrusted) return;
      if (event.type === 'pointerdown' && event.pointerType !== 'mouse') return;
      if (event.type === 'keydown' && event.key === 'Escape') return;
      resume();
    },
    toggle() {
      on = !on;
      if (master) master.gain.value = on ? 0.7 : 0;
      if (on) {
        ensure();
        resume();
      } else {
        music.pause();
        pendingSound = null;
        this.purr(false);
      }
      return on;
    },
    meow() { play((t) => voice(t, 520, 900, 420, 0.62, 0.3)); },
    mrrp() { play((t) => voice(t, 330, 520, 380, 0.22, 0.22)); },
    tap() {
      play((t) => {
        const o = ctx.createOscillator();
        o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.1);
        const g = ctx.createGain(); env(g, t, 0.004, 0.45, 0.1);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.15);
        burst(t, 0.04, 'lowpass', 900, 0.12);
      });
    },
    rustle() {
      play((t) => {
        for (let i = 0; i < 7; i++) burst(t + i * 0.06 + rand(0, 0.03), 0.09, 'bandpass', rand(3000, 6000), 0.09, 0.8);
      });
    },
    chime() {
      play((t) => [880, 1108.7, 1318.5, 1760].forEach((f, i) => tone(t + i * 0.11, f, 1.1, 0.12)));
    },
    purr(run) {
      if (run && ready()) {
        if (purrNodes) return;
        const src = ctx.createBufferSource(); src.buffer = brown; src.loop = true;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
        const am = ctx.createGain(); am.gain.value = 0.55;
        const lfo = ctx.createOscillator(); lfo.frequency.value = 24;
        const depth = ctx.createGain(); depth.gain.value = 0.4; lfo.connect(depth); depth.connect(am.gain);
        const out = ctx.createGain(); out.gain.value = 0.0001; out.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 0.6);
        src.connect(lp); lp.connect(am); am.connect(out); out.connect(master);
        src.start(); lfo.start(); purrNodes = { src, lfo, out };
      } else if (purrNodes && ctx) {
        const { src, lfo, out } = purrNodes; purrNodes = null;
        const t = ctx.currentTime;
        out.gain.cancelScheduledValues(t);
        out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), t);
        out.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        src.stop(t + 0.45); lfo.stop(t + 0.45);
      }
    },
  };
})();

/* ==========================================================================
   5. FX  hearts, prints, z's
   ========================================================================== */
const Fx = (() => {
  const layer = $('#fx'), prints = $('#prints');
  const COLORS = ['#c4663f', '#d98c7c', '#b9776b', '#e0a46f'];
  const heart = (x, y, size = rand(14, 24)) => {
    if (layer.childElementCount > 60) return;
    const e = h('span', { class: 'heart' });
    e.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;--dx:${rand(-40, 40).toFixed(0)}px;--rot:${rand(-25, 25).toFixed(0)}deg;color:${pick(COLORS)}`;
    e.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-heart"/></svg>';
    e.addEventListener('animationend', () => e.remove());
    layer.append(e);
  };
  const hearts = (n, x, y, spread = 30) => {
    for (let i = 0; i < n; i++) setTimeout(() => heart(x + rand(-spread, spread), y + rand(-10, 10)), REDUCED ? 0 : i * 90);
  };
  const print = (x, y, rot) => {
    const e = h('div', { class: 'print' });
    e.style.cssText = `left:${x}px;top:${y}px;transform:rotate(${rot}deg)`;
    e.innerHTML = '<svg viewBox="0 0 32 32"><use href="#i-paw"/></svg>';
    e.addEventListener('animationend', () => e.remove());
    prints.append(e);
  };
  // a short trail of tiny paw prints, walking away from the cat
  const trail = () => {
    if (REDUCED) return;
    const r = Cat.rect();
    const dir = Math.random() < 0.5 ? -1 : 1;
    const y0 = innerHeight - Math.max(40, r.height * 0.4);
    const x0 = r.left + r.width / 2 + dir * r.width * 0.55;
    for (let i = 0; i < 5; i++) {
      setTimeout(() => print(x0 + dir * i * 46, y0 - (i % 2 ? 12 : -12) - i * 6, dir * 90 + (i % 2 ? -10 : 10)), i * 160);
    }
  };
  const z = (x, y) => {
    const e = h('span', { class: 'zz', text: pick(['z', 'Z', 'z']) });
    e.style.left = x + 'px'; e.style.top = y + 'px';
    e.addEventListener('animationend', () => e.remove());
    layer.append(e);
  };
  return { heart, hearts, print, trail, z };
})();

/* ==========================================================================
   6. CAT
   A puppet built from springs. The pieces:
     - Spring  : a tiny physics value that overshoots and settles (squash, stretch, follow-through)
     - P       : the "pose targets" a state asks for (eyes, ears, tail, body…)
     - state   : one state at a time, with priorities, so animations never fight
     - layers  : blinking, ear twitches and breathing are additive, so they never conflict
   ========================================================================== */
class Spring {
  constructor(v = 0, k = 120, d = 14) { this.v = v; this.t = v; this.vel = 0; this.k = k; this.d = d; }
  step(dt) { const a = this.k * (this.t - this.v) - this.d * this.vel; this.vel += a * dt; this.v += this.vel * dt; }
}

const Cat = (() => {
  const svg = $('#catSvg'), bubble = $('#bubble'), bubbleText = $('#bubbleText');
  const E = {};
  ['cat', 'head', 'tail', 'earL', 'earR', 'pupilL', 'pupilR', 'pshapeL', 'pshapeR', 'irisL', 'irisR', 'lidL', 'lidR', 'ballL', 'ballR', 'happyL', 'happyR', 'lineL', 'lineR', 'yawnG', 'blushL', 'blushR', 'whiskL', 'whiskR', 'catSmile', 'catSadFace']
    .forEach((id) => { E[id] = document.getElementById(id); });

  const REACH = 300;                       // how far a paw reaches, in SVG units
  let rect = svg.getBoundingClientRect();
  const toSvg = (cx, cy) => ({ x: ((cx - rect.left) / rect.width) * 400, y: ((cy - rect.top) / rect.height) * 300 });
  const toClient = (x, y) => ({ x: rect.left + (x / 400) * rect.width, y: rect.top + (y / 300) * rect.height });
  const headClient = () => toClient(200, 130);

  /* ----- springs ----- */
  const sp = {
    gx: new Spring(0, 150, 17), gy: new Spring(0, 150, 17),        // eyes (fast)
    hx: new Spring(0, 50, 9.5), hy: new Spring(0, 50, 9.5), tilt: new Spring(0, 40, 8), // head (lazy)
    lid: new Spring(0, 500, 36), blink: new Spring(0, 1400, 75),
    dil: new Spring(0.2, 120, 16), mouth: new Spring(0, 140, 16),
    happy: new Spring(0, 150, 18), sad: new Spring(0, 110, 18), blush: new Spring(0, 60, 10), whisk: new Spring(0, 120, 12),
    ear: new Spring(0, 260, 22), twL: new Spring(0, 1000, 40), twR: new Spring(0, 1000, 40),
    by: new Spring(0, 45, 9), sx: new Spring(1, 260, 14), sy: new Spring(1, 260, 14),
    tailAmp: new Spring(0.5, 40, 8),
  };
  let tailPhase = 0, lineV = 0;

  /* ----- paws ----- */
  const MODES = { snap: [950, 48], fast: [420, 34], soft: [170, 21], slow: [70, 13] };
  const mkPaw = (name, sh, rest) => {
    const el = document.getElementById('paw' + name);
    const p = { name, sh, rest, el, arm: $('.arm', el), tip: $('.tip', el), toes: $('.toes', el), pad: $('.pad', el),
      x: new Spring(rest.x), y: new Spring(rest.y), p: new Spring(0, 200, 22), ov: null };
    p.arm.setAttribute('x1', sh.x); p.arm.setAttribute('y1', sh.y);
    return p;
  };
  const paws = { L: mkPaw('L', { x: 96, y: 360 }, { x: 116, y: 272 }), R: mkPaw('R', { x: 304, y: 360 }, { x: 284, y: 272 }) };
  const setMode = (p, m) => { const [k, d] = MODES[m]; p.x.k = p.y.k = k; p.x.d = p.y.d = d; };
  const pawMove = (p, x, y, mode = 'soft', pad) => { p.ov = { x, y }; setMode(p, mode); if (pad != null) p.p.t = pad; };
  const pawRelease = (p, mode = 'soft') => { p.ov = null; setMode(p, mode); p.p.t = 0; };

  /* ----- moods per section ----- */
  const MOODS = {
    home:     { lid: 0,    dil: 0.2,  tail: 0.5,  ear: 0, tailSpeed: 1.6 },
    story:    { lid: 0.05, dil: 0.18, tail: 0.35, ear: 4, tailSpeed: 1.3 },
    memories: { lid: 0,    dil: 0.3,  tail: 0.8,  ear: 3, tailSpeed: 2.2 },
    reasons:  { lid: 0,    dil: 0.3,  tail: 0.55, ear: 6, tailSpeed: 1.8 },
    letters:  { lid: 0.22, dil: 0.1,  tail: 0.3,  ear: -2, tailSpeed: 1.0 },
    surprise: { lid: 0,    dil: 0.6,  tail: 1.0,  ear: 7, tailSpeed: 3.2 },
  };
  let mood = MOODS.home;

  /* ----- pose targets + state machine ----- */
  const P = {};
  let gazeLock = null, decorTarget = null, lastActive = performance.now();
  const PRI = { idle: 0, sleeping: 1, react: 2, yawn: 2, wake: 2, happy: 3, greet: 3, nav: 4, catch: 4, surprise: 5, affection: 5, celebrate: 5, intro: 6, sad: 6 };
  const state = { name: 'idle', token: 0 };

  function relax() {
    Object.assign(P, { lid: mood.lid, dil: mood.dil, ear: mood.ear, tail: mood.tail, tailSpeed: mood.tailSpeed,
      happy: 0, sad: 0, blush: 0, mouth: 0, whisk: 0, tilt: 0, hx: 0, hy: 0, by: 0, sx: 1, sy: 1, line: false, knead: false, purr: false });
    gazeLock = null;
    for (const p of Object.values(paws)) pawRelease(p);
  }
  function begin(name, force = false) {
    if (!force && PRI[name] < PRI[state.name]) return 0;   // a busier state wins
    state.name = name; state.token++; relax();
    return state.token;
  }
  function end(token) { if (token !== state.token) return; state.name = 'idle'; state.token++; relax(); }
  const run = async (token, ms) => { if (ms) await wait(REDUCED ? Math.min(ms, 60) : ms); return token === state.token; };
  const lockGaze = (x, y, ms) => { gazeLock = { x, y, until: performance.now() + ms }; };

  /* ----- speech bubble ----- */
  let bubbleT = 0, introSpeaking = false;
  function showSpeech(text) {
    clearTimeout(bubbleT);
    bubbleText.textContent = text;
    bubble.classList.add('show');
  }
  function say(text, ms = 2200) {
    if (introSpeaking) return;
    showSpeech(text);
    bubbleT = setTimeout(() => bubble.classList.remove('show'), ms);
  }
  function sayIntro(text) {
    introSpeaking = text !== null;
    if (introSpeaking) {
      showSpeech(text);
    } else {
      bubble.classList.remove('show');
      bubbleText.textContent = '';
    }
  }

  /* ----- additive layers: blink + ear twitch ----- */
  function blink(double) {
    if (P.lid > 0.95 || sp.happy.t > 0.5) return;
    sp.blink.t = 1; setTimeout(() => { sp.blink.t = 0; }, 110);
    if (double) setTimeout(() => blink(false), 260);
  }
  function twitch() {
    const s = Math.random() < 0.5 ? sp.twL : sp.twR, amt = rand(10, 16);
    s.t = amt; setTimeout(() => { s.t = 0; }, 90);
    if (Math.random() < 0.3) setTimeout(() => { s.t = amt * 0.8; setTimeout(() => { s.t = 0; }, 80); }, 220);
  }

  /* ==================== BEHAVIOURS ==================== */

  /* ----- catching the laser (or anything else) ----- */
  async function catchAt(cx, cy, o = {}) {
    let contacted = false;
    const contact = (hit) => { if (!contacted) { contacted = true; if (o.onContact) o.onContact(hit); } };
    const t = begin('catch', o.force);
    if (!t) { contact(false); return 'busy'; }
    const getXY = o.getXY || (() => ({ x: cx, y: cy }));
    const c0 = getXY(), p0 = toSvg(c0.x, c0.y);
    const paw = paws[o.paw || (p0.x < 200 ? 'L' : 'R')];
    const dist = Math.hypot(p0.x - paw.sh.x, p0.y - paw.sh.y);
    const dirx = (p0.x - paw.sh.x) / (dist || 1);
    const stretch = !o.long && dist > REACH && dist <= REACH * 1.3;
    let outcome;
    if (o.long || dist <= REACH) outcome = (o.sure || Math.random() < 0.78) ? 'hit' : 'miss';
    else if (stretch) outcome = Math.random() < 0.5 ? 'hit' : 'miss';
    else outcome = 'far';
    const big = stretch || outcome === 'far';

    // 1. notice + anticipation (wind-up, pupils wide)
    lockGaze(c0.x, c0.y, 1600);
    P.dil = 1; P.ear = -8; P.tail = 1.3; P.tailSpeed = 5;
    pawMove(paw, paw.rest.x - dirx * 16, paw.rest.y + 14, 'fast', 0);
    P.sy = 0.95; P.sx = 1.02; P.by = 4; P.hy = 3;
    if (!await run(t, big ? 420 : 150)) { contact(false); return 'interrupted'; }

    // 2. strike (aim where the target is *now*)
    const now = getXY(), pt = toSvg(now.x, now.y);
    let ex = pt.x, ey = pt.y;
    const maxR = o.long ? 1e9 : stretch ? REACH * 1.3 : REACH;
    const dd = Math.hypot(ex - paw.sh.x, ey - paw.sh.y);
    if (dd > maxR) { ex = paw.sh.x + ((ex - paw.sh.x) * maxR) / dd; ey = paw.sh.y + ((ey - paw.sh.y) * maxR) / dd; }
    if (outcome === 'miss') { ex += rand(34, 56) * (Math.random() < 0.5 ? -1 : 1); ey += rand(-20, 40); }
    ey = Math.min(ey, 292);
    P.sy = big ? 1.09 : 1.04; P.sx = 0.97; P.by = big ? -22 : -6; P.hy = -2;
    pawMove(paw, ex, ey, 'snap', 1);
    if (!await run(t, 85)) { contact(false); return 'interrupted'; }

    // 3. contact + hold
    Sound.tap();
    if (outcome === 'hit') { Laser.hide(450); contact(true); } else contact(false);
    if (o.push) { pawMove(paw, ex + o.push * 48, ey, 'fast', 1); if (!await run(t, 130)) return 'interrupted'; }
    if (!await run(t, 140)) return 'interrupted';

    // 4. recovery + reaction
    relax();
    if (outcome === 'hit') {
      await run(t, 240);
    } else {
      P.tilt = (dirx > 0 ? -1 : 1) * 9; P.dil = 0; P.ear = 8;
      if (outcome === 'miss') { say(fmt(CONTENT.catSays.miss), 1400); Sound.mrrp(); }
      if (!await run(t, 800)) return 'interrupted';
    }
    end(t);
    return outcome;
  }

  const canReach = (cx, cy) => {
    const p = toSvg(cx, cy), s = p.x < 200 ? paws.L.sh : paws.R.sh;
    return Math.hypot(p.x - s.x, p.y - s.y) <= REACH * 0.95;
  };

  /* ----- paw gestures used for page navigation: resolves when content should switch ----- */
  function gesture(type, dir, targetEl) {
    return new Promise((resolve) => {
      const t = begin('nav');
      if (!t) return resolve();
      let done = false;
      const commit = () => { if (!done) { done = true; resolve(); } };
      setTimeout(commit, 600);
      (async () => {
        if (targetEl) { const r = targetEl.getBoundingClientRect(); lockGaze(r.left + r.width / 2, r.top + r.height / 2, 500); }
        P.dil = 0.6; P.ear = -6;
        const L = paws.L, R = paws.R;
        if (type === 'swipe') {
          const paw = dir > 0 ? L : R;
          pawMove(paw, paw.rest.x + (dir > 0 ? 30 : -30), 198, 'fast', 0); P.sy = 0.98;
          if (!await run(t, 150)) return commit();
          pawMove(paw, dir > 0 ? -40 : 440, 178, 'snap', 1); P.sx = 1.03; P.tilt = -dir * 3;
          await run(t, 70); Sound.tap(); commit();
          await run(t, 230);
        } else if (type === 'pull') {
          pawMove(R, 262, 62, 'fast', 1); P.by = -10; P.sy = 1.05;
          if (!await run(t, 170)) return commit();
          pawMove(R, 250, 230, 'fast', 0.4); P.by = 0; P.sy = 1;
          await run(t, 80); Sound.tap(); commit();
          await run(t, 260);
        } else if (type === 'push') {
          pawMove(L, 138, 205, 'fast', 0); pawMove(R, 262, 205, 'fast', 0); P.sy = 0.97;
          if (!await run(t, 150)) return commit();
          pawMove(L, 128, 128, 'snap', 1); pawMove(R, 272, 128, 'snap', 1); P.by = -8; P.sy = 1.05;
          await run(t, 80); Sound.tap(); commit();
          await run(t, 240);
        } else {            // tap, tap
          const paw = dir >= 0 ? R : L, rx = paw.rest.x;
          pawMove(paw, rx, 196, 'fast', 0);
          if (!await run(t, 130)) return commit();
          pawMove(paw, rx, 238, 'snap', 1);
          if (!await run(t, 70)) return commit();
          Sound.tap(); pawMove(paw, rx, 196, 'fast', 0);
          if (!await run(t, 110)) return commit();
          pawMove(paw, rx, 238, 'snap', 1);
          await run(t, 70); Sound.tap(); commit();
          await run(t, 180);
        }
      })().then(() => { commit(); end(t); });
    });
  }

  /* ----- greetings, surprise, petting, sleeping… ----- */
  async function wave() {
    const t = begin('greet'); if (!t) return;
    P.dil = 0.4; Sound.mrrp();
    const p = paws.R;
    pawMove(p, 296, 150, 'fast', 1);
    if (!await run(t, 320)) return;
    for (let i = 0; i < 3; i++) {
      pawMove(p, 326, 146, 'fast', 1); if (!await run(t, 190)) return;
      pawMove(p, 288, 152, 'fast', 1); if (!await run(t, 190)) return;
    }
    end(t);
  }

  async function intro() {
    const t = begin('intro', true);
    if (!await run(t, 900)) return;
    blink(false);
    if (!await run(t, 500)) return;
    say(fmt(CONTENT.catSays.hello), 3200);
    Sound.mrrp();
    if (!await run(t, 300)) return;
    end(t);
    wave();
  }

  async function refuse(button, line) {
    const t = begin('sad');
    const r = button.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const head = headClient();
    const target = toSvg(x, y);
    const paw = x < head.x ? paws.L : paws.R;

    P.sad = 1;
    P.dil = 0.57;
    P.ear = 10;
    P.tail = 0.08;
    P.tailSpeed = 0.7;
    P.lid = 0.29;
    P.hy = 15;
    P.by = 13;
    P.sy = 0.95;
    say(line, 2850);
    if (!REDUCED) {
      lockGaze(x, y, 280);
      pawMove(paw, lerp(paw.rest.x, clamp(target.x, 0, 400), 0.3), 217, 'soft', 0);
      if (!await run(t, 280)) return;
      pawRelease(paw);
    }
    lockGaze(head.x + (x < head.x ? 110 : -110), head.y + 150, 2600);
    await wait(2600);
    end(t);
  }

  function stopRefusal() {
    if (state.name !== 'sad') return;
    clearTimeout(bubbleT);
    bubble.classList.remove('show');
    end(state.token);
  }

  async function startle({ sneeze = false, msg = '!' } = {}) {
    const t = begin('surprise'); if (!t) return;
    P.dil = 1; P.ear = 14; P.whisk = 1; P.hy = 7; P.by = 4; P.sy = 0.97; P.tail = 1.5; P.tilt = rand(-4, 4);
    say(msg, 900);
    if (!await run(t, 450)) return;
    if (sneeze) {
      P.dil = 0; P.lid = 1; P.hy = -9; P.sy = 1.05; say('ah-choo!', 1200); Sound.mrrp();
      if (!await run(t, 320)) return;
    }
    await run(t, 300);
    end(t);
  }
  let boops = 0;
  const boop = () => { boops++; Sound.mrrp(); startle({ sneeze: boops % 3 === 0 }); };

  // petting
  let petAcc = 0, petLast = 0, happyUntil = 0, happyOn = false, sessions = 0, pokes = [];
  function stroke(dist) {
    const now = performance.now();
    if (now - petLast > 900) petAcc = 0;
    petLast = now; petAcc += dist;
    if (petAcc > 140) { happyUntil = now + 1100; startHappy(); }
  }
  async function startHappy() {
    if (happyOn) return;
    const t = begin('happy'); if (!t) return;
    happyOn = true; sessions++;
    P.happy = 1; P.blush = 0.7; P.ear = 5; P.tail = 1.2; P.tailSpeed = 3; P.knead = true; P.purr = true; P.hy = -3;
    if (sessions % 3 === 0) Sound.meow();
    say(fmt(CONTENT.catSays.pet), 1500);
    try {
      let n = 0;
      while (performance.now() < happyUntil && t === state.token) {
        if (n++ % 3 === 0) { const hc = headClient(); Fx.hearts(1, hc.x + rand(-30, 30), hc.y - 40); }
        await wait(200);
      }
      if (t === state.token) {
        if (sessions % 3 === 0) { const hc = headClient(); Fx.hearts(6, hc.x, hc.y - 40, 60); }
        end(t);
      }
    } finally { happyOn = false; }
  }
  function poke() {
    const now = performance.now();
    pokes = pokes.filter((x) => now - x < 2000); pokes.push(now);
    happyUntil = now + 900;
    const hc = headClient();
    Fx.heart(hc.x + rand(-30, 30), hc.y - 50);
    Sound.mrrp(); sp.sy.v = 0.94;
    if (pokes.length >= 3) { Fx.hearts(7, hc.x, hc.y - 40, 60); Sound.meow(); pokes = []; happyUntil = now + 1800; }
    startHappy();
  }

  async function sleep() {
    const t = begin('sleeping'); if (!t) return;
    P.lid = 1; P.line = true; P.dil = 0; P.ear = 2; P.tail = 0.12; P.tailSpeed = 0.8; P.hy = 10; P.by = 8; P.tilt = -5; P.purr = true;
    for (const p of Object.values(paws)) pawMove(p, p.rest.x + (p.name === 'L' ? 4 : -4), p.rest.y + 14, 'slow', 0);
    say(fmt(CONTENT.catSays.sleepy), 1800);
    while (t === state.token) {
      const hc = headClient(); Fx.z(hc.x + rand(40, 70), hc.y - 20);
      await wait(1900);
    }
  }
  async function wake() {
    if (state.name !== 'sleeping') return;
    const t = begin('wake');
    P.lid = 0.6; P.dil = 0.1;
    if (!await run(t, 350)) return;
    P.lid = 0; P.sy = 1.05; P.by = -8;
    if (!await run(t, 350)) return;
    P.sy = 1; P.by = 0; P.dil = 0.6; blink(false); say(fmt(CONTENT.catSays.wake), 1400);
    await run(t, 300);
    end(t);
  }
  async function yawn() {
    const t = begin('yawn'); if (!t) return;
    P.lid = 0.5; P.mouth = 1; P.hy = -6; P.tilt = -4; P.ear = 8; P.dil = 0; P.whisk = 0.6;
    if (!await run(t, 1500)) return;
    P.mouth = 0; P.lid = 0.7;
    if (!await run(t, 400)) return;
    end(t);
  }
  async function affection(on) {
    if (on) {
      const t = begin('affection'); if (!t) return;
      P.lid = 0.5; P.blush = 0.5; P.tail = 0.7; P.tailSpeed = 1.4; P.purr = true; P.tilt = 5; P.ear = 2; P.dil = 0.55; P.hy = -2;
      Sound.mrrp();
      while (t === state.token) {
        const hc = headClient(); Fx.hearts(2, hc.x, hc.y - 50, 50);
        await wait(1500); if (t !== state.token) break;
        P.lid = 0.95; await wait(420); if (t !== state.token) break;
        P.lid = 0.5; await wait(900);
      }
    } else if (state.name === 'affection') {
      const t = state.token;
      P.happy = 1; P.blush = 0.8; P.lid = 0;
      await wait(650);
      end(t);
    }
  }
  async function celebrate(line) {
    const t = begin('celebrate', Boolean(line)); if (!t) return;
    const cheerMs = 1650;
    const readingTime = line ? wait(cheerMs) : null;
    if (line) say(line, cheerMs);
    P.happy = 1; P.blush = 0.8; P.tail = 1.8; P.tailSpeed = 7; P.purr = true;
    const hops = line && REDUCED ? 0 : 3;
    if (hops) {
      pawMove(paws.L, 130, 170, 'fast', 1);
      pawMove(paws.R, 270, 170, 'fast', 1);
    }
    Sound.meow();
    try {
      for (let i = 0; i < hops; i++) {
        P.by = -20; P.sy = 1.1; P.sx = 0.96; if (!await run(t, 220)) return;
        P.by = 3; P.sy = 0.94; P.sx = 1.04;
        const hc = headClient(); Fx.hearts(5, hc.x, hc.y - 40, 60);
        if (!await run(t, 200)) return;
      }
      P.by = 0; P.sy = 1; P.sx = 1;
      if (!readingTime) await run(t, 1200);
    } finally {
      if (readingTime) await readingTime;
      end(t);
    }
  }
  async function react(id) {
    const t = begin('react'); if (!t) return;
    if (id === 'story') { lockGaze(innerWidth * 0.2, innerHeight * 0.35, 600); if (!await run(t, 600)) return; lockGaze(innerWidth * 0.8, innerHeight * 0.45, 600); await run(t, 600); }
    else if (id === 'memories') { P.tail = 1.5; P.tailSpeed = 5; P.ear = -6; await run(t, 1000); }
    else if (id === 'reasons') { P.ear = -10; P.dil = 0.55; await run(t, 900); }
    else if (id === 'letters') { P.lid = 1; if (!await run(t, 380)) return; P.lid = 0.22; await run(t, 200); }
    else if (id === 'surprise') { P.dil = 1; P.tail = 1.6; P.tailSpeed = 7; Sound.mrrp(); await run(t, 600); }
    end(t);
  }
  let lastCurious = 0;
  function curious(side = 1) {                      // tiny head-tilt while idle (hovering photos, timeline cards…)
    const now = performance.now();
    if (state.name !== 'idle' || now - lastCurious < 3000) return;
    lastCurious = now;
    const tk = state.token;
    P.tilt = side * 8; P.dil = Math.min(1, mood.dil + 0.3); P.ear = -6;
    setTimeout(() => { if (state.token === tk && state.name === 'idle') relax(); }, 1100);
  }

  function setSection(id) {
    if (id !== 'home') stopRefusal();
    mood = MOODS[id] || MOODS.home;
    if (state.name === 'idle') relax();
    react(id);
  }
  function activity() {
    lastActive = performance.now();
    if (state.name === 'sleeping') wake();
  }

  /* ==================== PER-FRAME UPDATE ==================== */
  const tailPath = (s) => `M338 335C384 308 ${398 + s * 0.5} 262 ${390 + s} 216C${386 + s * 1.25} 190 ${366 + s * 1.6} 178 ${354 + s * 1.5} 190`;
  let purring = false;

  function update(dt, now) {
    rect = svg.getBoundingClientRect();
    const t = now / 1000, asleep = state.name === 'sleeping';

    // gaze: the laser by default, or whatever the cat has been told to look at
    let tx = ptr.x, ty = ptr.y;
    if (gazeLock && now < gazeLock.until) { tx = gazeLock.x; ty = gazeLock.y; }
    else if (decorTarget && now - ptr.lastMove > 1200) { tx = decorTarget.x; ty = decorTarget.y; }
    const ex = rect.left + rect.width * 0.5, ey = rect.top + rect.height * (190 / 300);
    const sc = Math.max(rect.width, 260) * 0.8;
    let gx = Math.tanh((tx - ex) / sc), gy = Math.tanh((ty - ey) / sc);
    if (!ptr.seen && !gazeLock) { gx = 0; gy = -0.35; }                 // looks up, like the reference
    gx += Math.sin(t * 1.3) * 0.025 + Math.sin(t * 3.1) * 0.012;        // tiny organic drift
    gy += Math.sin(t * 1.7 + 1) * 0.025;
    if (asleep) { gx = 0; gy = 0.3; }
    sp.gx.t = gx; sp.gy.t = gy;
    sp.hx.t = gx * 8 + P.hx; sp.hy.t = gy * 3 + P.hy; sp.tilt.t = gx * 5 + P.tilt;

    // excitement from fast laser movement
    ptr.speed = lerp(ptr.speed, Math.hypot(ptr.x - ptr.px, ptr.y - ptr.py) / Math.max(dt, 0.001), 0.15);
    ptr.px = ptr.x; ptr.py = ptr.y;
    const free = state.name === 'idle';
    sp.dil.t = clamp(P.dil + (free && ptr.seen ? clamp(ptr.speed / 1800, 0, 1) * 0.45 : 0), 0, 1);
    sp.tailAmp.t = P.tail + (free ? clamp(ptr.speed / 2500, 0, 0.6) : 0);

    sp.lid.t = P.lid; sp.mouth.t = P.mouth; sp.happy.t = P.happy; sp.sad.t = P.sad; sp.blush.t = P.blush; sp.whisk.t = P.whisk;
    sp.ear.t = P.ear; sp.by.t = P.by; sp.sx.t = P.sx; sp.sy.t = P.sy;

    for (let i = 0; i < 2; i++) {                                         // two sub-steps keeps stiff springs stable
      const h2 = (REDUCED ? Math.min(dt * 3, 0.03) : dt) / 2;
      for (const k in sp) sp[k].step(h2);
      for (const p of Object.values(paws)) {
        let tx2 = p.rest.x, ty2 = p.rest.y;
        if (p.ov) { tx2 = p.ov.x; ty2 = p.ov.y; }
        else if (P.knead) ty2 += Math.sin(t * 9 + (p.name === 'L' ? 0 : Math.PI)) * 7;
        p.x.t = tx2; p.y.t = ty2; p.x.step(h2); p.y.step(h2); p.p.step(h2);
      }
    }

    /* ---- write to the SVG ---- */
    const f = (n) => n.toFixed(2);
    const closed = clamp(Math.max(sp.lid.v, sp.blink.v), 0, 1), lidH = f(closed * 92);
    E.lidL.setAttribute('height', lidH); E.lidR.setAttribute('height', lidH);
    const hp = clamp(sp.happy.v, 0, 1);
    E.ballL.setAttribute('opacity', f(1 - hp)); E.ballR.setAttribute('opacity', f(1 - hp));
    E.happyL.setAttribute('opacity', f(hp)); E.happyR.setAttribute('opacity', f(hp));
    lineV = lerp(lineV, P.line && closed > 0.9 && hp < 0.5 ? 1 : 0, 0.2);
    E.lineL.setAttribute('opacity', f(lineV)); E.lineR.setAttribute('opacity', f(lineV));

    const dil = clamp(sp.dil.v, 0, 1.1), prx = f(8 + 15 * dil), pry = f(23 + 3 * dil);
    E.pshapeL.setAttribute('rx', prx); E.pshapeR.setAttribute('rx', prx);
    E.pshapeL.setAttribute('ry', pry); E.pshapeR.setAttribute('ry', pry);
    const pt = `translate(${f(sp.gx.v * 9)} ${f(sp.gy.v * 8)})`, it = `translate(${f(sp.gx.v * 5)} ${f(sp.gy.v * 4)})`;
    E.pupilL.setAttribute('transform', pt); E.pupilR.setAttribute('transform', pt);
    E.irisL.setAttribute('transform', it); E.irisR.setAttribute('transform', it);

    E.earL.setAttribute('transform', `rotate(${f(-(sp.ear.v + sp.twL.v))} 150 150)`);
    E.earR.setAttribute('transform', `rotate(${f(sp.ear.v + sp.twR.v)} 250 150)`);
    E.whiskL.setAttribute('transform', `rotate(${f(sp.whisk.v * 9)} 140 244)`);
    E.whiskR.setAttribute('transform', `rotate(${f(-sp.whisk.v * 9)} 260 244)`);
    E.yawnG.setAttribute('transform', `translate(200 248) scale(1 ${f(Math.max(0.001, sp.mouth.v))})`);
    const sad = clamp(sp.sad.v, 0, 1);
    E.catSadFace.setAttribute('opacity', f(sad));
    E.catSmile.setAttribute('opacity', f(1 - sad));
    E.blushL.setAttribute('opacity', f(clamp(sp.blush.v, 0, 1))); E.blushR.setAttribute('opacity', f(clamp(sp.blush.v, 0, 1)));
    E.head.setAttribute('transform', `translate(${f(sp.hx.v)} ${f(sp.hy.v)}) rotate(${f(sp.tilt.v)} 200 300)`);

    const breath = REDUCED ? 0 : Math.sin(t * (asleep ? 1.1 : 1.8));
    E.cat.setAttribute('transform',
      `translate(200 ${f(300 + sp.by.v + breath * (asleep ? 1.8 : 1.1))}) scale(${(sp.sx.v * (1 - breath * 0.002)).toFixed(4)} ${(sp.sy.v * (1 + breath * (asleep ? 0.006 : 0.004))).toFixed(4)}) translate(-200 -300)`);

    tailPhase += dt * P.tailSpeed;
    E.tail.setAttribute('d', tailPath(Math.sin(tailPhase) * sp.tailAmp.v * 16 * (REDUCED ? 0.25 : 1)));

    for (const p of Object.values(paws)) {
      const x = p.x.v, y = p.y.v + (p.ov ? 0 : breath * 0.8), dx = x - p.sh.x, dy = y - p.sh.y, len = Math.hypot(dx, dy);
      p.arm.setAttribute('x2', f(x)); p.arm.setAttribute('y2', f(y));
      p.arm.setAttribute('stroke-width', f(58 - clamp((len - 290) / 12, 0, 18)));
      p.tip.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f((Math.atan2(dy, dx) * 180) / Math.PI + 90)})`);
      const pd = clamp(p.p.v, 0, 1);
      p.pad.setAttribute('opacity', f(pd)); p.toes.setAttribute('opacity', f(1 - pd));
    }

    const wantPurr = P.purr && Sound.ready;
    if (wantPurr !== purring) { purring = wantPurr; Sound.purr(wantPurr); }
  }

  /* ==================== IDLE SCHEDULER ==================== */
  let nextBlink = 0, nextEar = 0, nextYawn = 0;
  function schedule() {
    const now = performance.now();
    if (document.hidden) return;
    const asleep = state.name === 'sleeping', idle = state.name === 'idle', idleFor = now - lastActive;
    if (now >= nextBlink) { if (!asleep) blink(Math.random() < 0.18); nextBlink = now + rand(2600, 6000); }
    if (now >= nextEar) { if (!asleep) twitch(); nextEar = now + rand(5000, 11000); }
    if (idle && !Paper.isOpen()) {
      if (idleFor > CONTENT.sleepAfterMs) { sleep(); return; }
      if (now >= nextYawn && idleFor > 12000) { yawn(); nextYawn = now + rand(40000, 90000); return; }
    }
  }

  function init() {
    mood = MOODS.home; relax();
    const t0 = performance.now();
    nextBlink = t0 + 3000; nextEar = t0 + 6000; nextYawn = t0 + 40000;
    const size = () => { rect = svg.getBoundingClientRect(); document.documentElement.style.setProperty('--cat-h', Math.round(rect.height * 0.9) + 'px'); };
    size();
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(svg);
    else addEventListener('resize', size);
    setInterval(schedule, 400);
  }

  return {
    init, update, say, sayIntro, catchAt, gesture, canReach, intro, wave, boop, startle, stroke, poke, affection, celebrate, curious,
    setSection, activity, blink, headClient, refuse, stopRefusal,
    rect: () => rect,
    isFree: () => state.name === 'idle',
    set decorTarget(v) { decorTarget = v; },
  };
})();

/* ==========================================================================
   Falling decorations the cat tries to catch
   ========================================================================== */
const Decor = (() => {
  const layer = $('#decor');
  let item = null, next = performance.now() + rand(14000, 22000);
  const KINDS = [
    '<svg viewBox="0 0 30 30"><path d="M4 26C4 12 14 4 27 4c0 14-8 22-23 22z" fill="#a3ae8b" stroke="#6e7440" stroke-width="2"/><path d="M4 26L20 11" stroke="#6e7440" stroke-width="2"/></svg>',
    '<svg viewBox="0 0 30 30"><path d="M15 2l3.5 9.5L28 15l-9.5 3.5L15 28l-3.5-9.5L2 15l9.5-3.5z" fill="#c4663f"/></svg>',
    '<svg viewBox="0 0 30 30"><path d="M6 26C4 14 12 4 25 4c-1 14-9 22-19 22z" fill="#efe3cb" stroke="#a89578" stroke-width="2"/><path d="M6 26L22 8M12 18l5 1M15 14l5 0" stroke="#a89578" stroke-width="1.6"/></svg>',
    '<svg viewBox="0 0 30 30"><path d="M15 26l-1.7-1.5C7 19 3 15.5 3 11.2 3 7.6 5.8 5 9.2 5c2 0 3.9 1 5.8 2.7C16.900 6 18.800 5 20.800 5 24.200 5 27 7.600 27 11.200c0 4.300-4 7.800-10.300 13.300z" fill="#d49a8a"/></svg>',
  ];
  const pos = (it) => ({ x: it.x + Math.sin(it.t * 1.8 + it.ph) * it.amp, y: it.y });
  function spawn() {
    const r = Cat.rect(), cx = r.left + r.width / 2;
    const el = h('div', { class: 'decor-item' });
    el.innerHTML = pick(KINDS);
    layer.append(el);
    item = { el, x: clamp(cx + rand(-1, 1) * Math.min(340, innerWidth * 0.35), 30, innerWidth - 30), y: -30, vy: rand(120, 160), t: 0, ph: rand(0, 6), amp: rand(18, 38), rot: rand(0, 360), vr: rand(-80, 80), mode: 'fall', vx: 0, op: 1, tried: false };
  }
  function remove() { if (item) { item.el.remove(); item = null; } Cat.decorTarget = null; next = performance.now() + rand(22000, 42000); }
  function pop() {
    if (!item) return;
    item.mode = 'pop'; item.vx = rand(180, 280) * (Math.random() < 0.5 ? -1 : 1); item.vy = -220; item.vr = rand(-500, 500);
    const p = pos(item); item.x = p.x; item.t = 0; item.amp = 0;
    Fx.hearts(2, p.x, p.y, 10);
  }
  function update(dt, now) {
    if (!item) {
      if (now > next && !document.hidden && Cat.isFree() && !Paper.isOpen()) spawn();
      return;
    }
    item.t += dt; item.rot += item.vr * dt;
    if (item.mode === 'fall') { item.y += item.vy * dt; } else { item.x += item.vx * dt; item.y += item.vy * dt; item.vy += 600 * dt; item.op -= dt * 1.8; }
    const p = pos(item);
    item.el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${item.rot.toFixed(0)}deg)`;
    item.el.style.opacity = Math.max(0, item.op).toFixed(2);
    Cat.decorTarget = item.mode === 'fall' ? p : null;
    if (item.mode === 'fall' && !item.tried && Cat.isFree() && Cat.canReach(p.x, p.y)) {
      item.tried = true;
      const it = item;
      Cat.catchAt(p.x, p.y, {
        getXY: () => { const q = pos(it); return { x: q.x, y: q.y + it.vy * 0.2 }; },    // lead the target a little
        onContact: (hit) => { if (hit) pop(); },
      });
    }
    if (item.y > innerHeight + 40 || item.op <= 0) remove();
  }
  return { update };
})();

/* ==========================================================================
   7. PAGES
   ========================================================================== */
const Paper = (() => {
  const modal = $('#paper'), titleEl = $('#paperTitle'), body = $('#paperBody'), signEl = $('#paperSign');
  const dismiss = $('#paperClose'), paperScroll = $('.paper-scroll', modal);
  const background = [$('#stage'), $('.skip'), $('#soundToggle'), $('#petBtn'), $('#catWrap')];
  let opener = null, after = null;
  const isOpen = () => !modal.hidden;
  function show({ title, paragraphs = [], sign = '', after: cb, from, finale = false }) {
    if (isOpen()) return false;
    opener = from || document.activeElement;
    after = cb;
    titleEl.textContent = fmt(title);
    body.replaceChildren(...paragraphs.map((p) => h('p', { text: fmt(p) })));
    signEl.textContent = fmt(sign);
    modal.classList.toggle('final-paper', finale);
    modal.hidden = false;
    paperScroll.scrollTop = 0;
    background.forEach((el) => { el.inert = true; });
    dismiss.focus({ preventScroll: true });
    return true;
  }
  function close(restore = true) {
    if (!isOpen()) return;
    modal.hidden = true;
    background.forEach((el) => { el.inert = false; });
    if (restore) opener?.focus({ preventScroll: true });
    const cleanup = after;
    opener = after = null;
    cleanup?.();
  }
  modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') {
      e.preventDefault();
      (document.activeElement === dismiss ? paperScroll : dismiss).focus();
    }
  });
  return { show, close, isOpen };
})();

const VIEWS = ['intro', 'home', 'story', 'reasons', 'memories', 'letters', 'surprise'];
const GESTURE = { intro: 'tap', home: 'tap', story: 'swipe', memories: 'pull', reasons: 'push', letters: 'tap', surprise: 'swipe' };
const views = {};
let current = 'intro';
let navigation = 0;
const route = () => {
  const id = location.hash.slice(1);
  return VIEWS.includes(id) ? id : 'intro';
};

function showView(id, initial = false, entryTransform = 'translateY(10px)') {
  const next = views[id];
  current = id;
  for (const view of Object.values(views)) {
    view.getAnimations().forEach((animation) => animation.cancel());
    view.hidden = view !== next;
  }
  if (id !== 'memories' && $('#momentDialog').open) $('#momentDialog').close();
  if (id !== 'reasons' && $('#allReasons').open) $('#allReasons').close();
  Clips.setActive(id === 'letters');
  Reasons.sync();
  Cat.setSection(id);
  if (id === 'intro') Intro.start();
  else Intro.stop();
  if (id === 'surprise') Game.reset();
  if (initial) return;
  $('#stage').scrollTop = 0;
  window.scrollTo(0, 0);
  $('h1, h2', next).focus({ preventScroll: true });
  if (!REDUCED) next.animate([{ opacity: 0, transform: entryTransform }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'ease-out' });
}

async function go(id, from) {
  if (!VIEWS.includes(id) || id === current || Paper.isOpen()) return;
  const request = ++navigation;
  const dir = VIEWS.indexOf(id) > VIEWS.indexOf(current) ? 1 : -1;
  await Cat.gesture(GESTURE[id], dir, from);
  if (request !== navigation || Paper.isOpen()) return;
  history.pushState(null, '', '#' + id);
  showView(id);
  if (id === 'story') Fx.trail();
}

const Intro = (() => {
  const bubble = $('#bubble'), line = $('#bubbleText'), next = $('#introNext');
  const hint = $('#introHint');
  const lines = CONTENT.intro.lines.map((text) => fmt(text));
  const hintDelay = 5 * 1000;
  let index = 0, hintTimer, hintAt, departure, finishing = false;

  function syncHint() {
    clearTimeout(hintTimer);
    if (current !== 'intro' || finishing || document.hidden) return;
    const remaining = hintAt - performance.now();
    if (remaining > 0) hintTimer = setTimeout(syncHint, remaining);
    else hint.hidden = false;
  }

  function showLine() {
    Cat.sayIntro(lines[index]);
    if (index > 0) Sound.mrrp();
    next.setAttribute('aria-label', index === lines.length - 1 ? 'Continue to the question' : 'Next line from Soot');
    line.getAnimations().forEach((animation) => animation.cancel());
    if (!REDUCED) line.animate([
      { opacity: 0, transform: 'translateY(7px)' },
      { opacity: 1, transform: 'none' },
    ], { duration: 320, easing: 'ease-out' });
    hint.hidden = true;
    hintAt = performance.now() + hintDelay;
    syncHint();
  }

  async function panToQuestion() {
    finishing = true;
    hint.hidden = true;
    const request = ++navigation;
    if (!REDUCED) {
      departure = bubble.animate([
        { opacity: 1, translate: '0px' },
        { opacity: 0, translate: '-40px' },
      ], { duration: 300, easing: 'ease-in', fill: 'forwards' });
      await departure.finished.catch(() => {});
    }
    if (request !== navigation || current !== 'intro') return;
    history.replaceState(null, '', '#home');
    showView('home', false, 'translateX(64px)');
  }

  function advance(event) {
    if (current !== 'intro' || finishing || event.defaultPrevented) return;
    clearTimeout(hintTimer);
    if (index === lines.length - 1) {
      panToQuestion();
      return;
    }
    index++;
    showLine();
  }

  addEventListener('click', advance);
  document.addEventListener('visibilitychange', syncHint);
  return {
    stop() {
      clearTimeout(hintTimer);
      hint.hidden = true;
      if (next.hidden) return;
      next.hidden = true;
      Cat.sayIntro(null);
      departure?.cancel();
      departure = null;
      line.getAnimations().forEach((animation) => animation.cancel());
    },
    start() {
      index = 0;
      finishing = false;
      next.hidden = false;
      showLine();
      if (Cat.isFree()) Cat.wave();
    },
  };
})();

function bindOpeningQuestion() {
  const yes = $('#answerYes'), no = $('#answerNo');
  const labels = CONTENT.home.yesLabels;
  let growth = 0, continuing = false;
  let replies = [], lastReply, bounce;
  no.addEventListener('click', () => {
    if (continuing) return;
    growth = Math.min(growth + 1, labels.length - 1);
    yes.style.setProperty('--growth', growth);
    yes.textContent = labels[growth];
    bounce?.cancel();
    if (!REDUCED) {
      bounce = yes.animate([
        { transform: 'none' },
        { transform: 'translateY(-8px) rotate(-4deg) scale(1.045)', offset: .36 },
        { transform: 'rotate(2deg)', offset: .72 },
        { transform: 'none' },
      ], { duration: 420, easing: 'ease-out' });
    }
    if (!replies.length) replies = [...CONTENT.home.noReplies];
    let index = Math.floor(Math.random() * replies.length);
    if (replies[index] === lastReply && replies.length > 1) index = (index + 1) % replies.length;
    [lastReply] = replies.splice(index, 1);
    Cat.refuse(no, fmt(lastReply ?? 'Mrrp…'));
  });
  yes.addEventListener('click', async () => {
    if (continuing) return;
    continuing = true;
    bounce?.cancel();
    Cat.stopRefusal();
    const request = navigation;
    try {
      await Cat.celebrate('YIPPEEE!!');
      if (request !== navigation || current !== 'home') return;
      await go('story', yes);
      if (current !== 'home') {
        growth = 0;
        yes.style.removeProperty('--growth');
        yes.textContent = labels[0];
      }
    } finally {
      continuing = false;
    }
  });
}

/* ----- section: First date ----- */
function renderFirstDate() {
  const box = $('#photoBox'), prints = $('#photoPrints'), grid = $('#datePrints');
  const photos = CONTENT.story.photos;
  photos.forEach((photo, i) => {
    const picture = h('img', { id: `date-picture-${i}`, src: photo.photo, alt: fmt(photo.alt), decoding: 'async' });
    const caption = h('span', { class: 'date-photo-caption', id: `date-caption-${i}`, text: fmt(photo.caption) });
    if (photo.position) picture.style.objectPosition = photo.position;
    const front = h('span', { class: 'date-photo-front', 'aria-hidden': 'true' }, picture, caption);
    const back = h('span', { class: 'date-photo-back', 'aria-hidden': 'true' },
      h('span', { class: 'date-photo-paper' }, svgIcon('i-paw')));
    const card = h('button', {
      type: 'button',
      class: 'date-photo',
      'aria-label': `Photo ${i + 1} of ${photos.length}`,
      'aria-pressed': 'false',
    }, h('span', { class: 'date-photo-rotator' }, back, front));
    card.style.setProperty('--angle-offset', `${rand(-2, 2).toFixed(1)}deg`);
    card.style.setProperty('--position-offset', `${rand(-2, 2).toFixed(1)}%`);
    card.addEventListener('click', () => {
      const r = card.getBoundingClientRect();
      const flipped = card.getAttribute('aria-pressed') === 'false';
      card.setAttribute('aria-pressed', String(flipped));
      front.setAttribute('aria-hidden', String(!flipped));
      if (flipped) card.setAttribute('aria-describedby', `${picture.id} ${caption.id}`);
      else card.removeAttribute('aria-describedby');
      Sound.rustle();
      Fx.hearts(REDUCED ? 2 : 4, r.left + r.width / 2, r.top + r.height * .42, Math.min(34, r.width / 5));
      Cat.curious(i % 2 ? 1 : -1);
    });
    grid.append(card);
  });
  box.addEventListener('click', async () => {
    if (box.getAttribute('aria-expanded') === 'true') return;
    box.setAttribute('aria-expanded', 'true');
    Sound.rustle();
    const origin = box.getBoundingClientRect();
    prints.inert = true;
    prints.hidden = false;
    const animations = [];
    if (!REDUCED) {
      const easing = 'cubic-bezier(.2,.7,.24,1)';
      animations.push(
        $('.photo-box-lid', box).animate([
          { transform: 'perspective(650px) rotateX(0deg)' },
          { transform: 'perspective(650px) rotateX(76deg)' },
        ], { duration: 510, easing, fill: 'both' }),
        box.animate([
          { opacity: 1 }, { opacity: 1, offset: .48 }, { opacity: 0 },
        ], { duration: 760, easing: 'linear', fill: 'both' }),
        $('.photo-instruction', prints).animate([
          { opacity: 0 }, { opacity: 1 },
        ], { delay: 430, duration: 280, easing, fill: 'both' }),
      );
      Array.from(grid.children).forEach((card, i) => {
        const end = card.getBoundingClientRect();
        const dx = origin.left + origin.width / 2 - (end.left + end.width / 2);
        const dy = origin.top + origin.height / 2 - (end.top + end.height / 2);
        animations.push(card.animate([
          { translate: `${dx}px ${dy + 12}px`, scale: .53, opacity: 0 },
          { translate: `${dx * .72}px ${dy * .72 - 12}px`, scale: .75, opacity: 1, offset: .24 },
          { translate: '0px 0px', scale: 1, opacity: 1 },
        ], { delay: 155 + i * 85, duration: 610, easing, fill: 'both' }));
      });
      await Promise.allSettled(animations.map((animation) => animation.finished));
    }
    box.hidden = true;
    animations.forEach((animation) => animation.cancel());
    prints.inert = false;
    if (current === 'story') {
      const first = grid.firstElementChild;
      first?.focus({ preventScroll: true });
      const stage = $('#stage');
      if (stage.scrollHeight > stage.clientHeight) first?.scrollIntoView({ block: 'nearest' });
    }
  });
}

/* ----- section: Memories ----- */
function renderMemories() {
  const box = $('#scrap'), dialog = $('#momentDialog'), print = $('#momentPhoto');
  const controls = $('#momentPhotoNav'), count = $('#momentPhotoCount');
  const contents = $('.moment-contents', dialog);
  const sheet = $('.moment-sheet', dialog);
  const bar = $('.moment-dialog-bar', dialog), closeButton = $('button', bar);
  const title = $('#momentTitle');
  let photos = [], index = 0, opening = false, touchStart, opener, backdropPressed = false;
  let closeTap;

  async function closeMoment(event) {
    event.preventDefault();
    if (!dialog.open || dialog.classList.contains('closing')) return;
    if (!REDUCED) {
      dialog.classList.add('closing');
      await Promise.allSettled(contents.getAnimations().map((animation) => animation.finished));
    }
    if (dialog.open) dialog.close();
  }

  bar.addEventListener('submit', closeMoment);
  // A photo swipe can suppress the next synthesized click on touchscreens.
  closeButton.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' && event.isPrimary) {
      closeTap = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }
  });
  closeButton.addEventListener('pointercancel', () => { closeTap = null; });
  closeButton.addEventListener('pointerup', (event) => {
    if (closeTap?.id !== event.pointerId) return;
    const { x, y } = closeTap;
    closeTap = null;
    if (Math.hypot(event.clientX - x, event.clientY - y) <= 12 &&
        closeButton.contains(document.elementFromPoint(event.clientX, event.clientY))) closeMoment(event);
  });
  dialog.addEventListener('cancel', closeMoment);
  function onBackdrop(event) {
    if (event.target !== dialog) return false;
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
  }
  dialog.addEventListener('pointerdown', (event) => {
    backdropPressed = event.button === 0 && onBackdrop(event);
  });
  dialog.addEventListener('pointercancel', () => { backdropPressed = false; });
  dialog.addEventListener('click', (event) => {
    const shouldClose = backdropPressed && onBackdrop(event);
    backdropPressed = false;
    if (shouldClose) closeMoment(event);
  });
  dialog.addEventListener('close', () => {
    dialog.classList.remove('closing');
    backdropPressed = false;
    if (current === 'memories' && !dialog.open) opener?.focus({ preventScroll: true });
  });

  function renderPhoto(direction = 0) {
    const picture = photos[index];
    print.getAnimations().forEach((animation) => animation.cancel());
    if (picture) {
      const img = h('img', { src: picture.photo, alt: picture.alt ? fmt(picture.alt) : `${title.textContent}, photo ${index + 1} of ${photos.length}` });
      const crop = h('div', { class: 'moment-photo-crop' }, img);
      if (picture.position) crop.style.setProperty('--photo-position', picture.position);
      if (picture.zoom) crop.style.setProperty('--photo-zoom', picture.zoom);
      print.replaceChildren(crop);
    } else {
      print.replaceChildren(h('div', { class: 'moment-photo-placeholder' }, svgIcon('i-heart'), 'A photo to add'));
    }
    controls.hidden = photos.length < 2;
    count.textContent = picture ? `${index + 1} / ${photos.length}` : '';
    if (direction && !REDUCED) print.animate([
      { opacity: 0, translate: `${direction * 22}px 0` },
      { opacity: 1, translate: '0 0' },
    ], { duration: 240, easing: 'ease-out' });
  }

  function step(direction) {
    if (photos.length < 2) return;
    index = (index + direction + photos.length) % photos.length;
    renderPhoto(direction);
  }

  $('#momentPrevious').addEventListener('click', () => step(-1));
  $('#momentNext').addEventListener('click', () => step(1));
  dialog.addEventListener('keydown', (event) => {
    if (photos.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });
  print.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    touchStart = { x: event.clientX, y: event.clientY };
    print.setPointerCapture(event.pointerId);
  });
  print.addEventListener('pointercancel', () => { touchStart = null; });
  print.addEventListener('pointerup', (event) => {
    if (!touchStart) return;
    const dx = event.clientX - touchStart.x, dy = event.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  });

  CONTENT.memories.items.forEach((memory, i) => {
    const flap = h('span', { class: 'moment-flap' });
    const button = h('button', { type: 'button', class: 'moment-envelope', 'aria-haspopup': 'dialog', 'aria-controls': dialog.id },
      h('span', { class: 'moment-fold', 'aria-hidden': 'true' }, flap, h('span', { class: 'moment-seal' }, svgIcon('i-heart'))),
      h('span', { class: 'moment-label', text: fmt(memory.title) }));
    button.addEventListener('pointerenter', () => Cat.curious(i % 2 ? 1 : -1));
    button.addEventListener('click', async () => {
      if (opening || dialog.open || Paper.isOpen()) return;
      opening = true;
      const request = navigation;
      const unfold = !REDUCED && flap.animate([
        { transform: 'rotateX(0)' },
        { transform: 'rotateX(155deg)' },
      ], { duration: 230, easing: 'ease-out', fill: 'forwards' });
      Sound.rustle();
      if (unfold) await unfold.finished.catch(() => {});
      unfold && unfold.cancel();
      opening = false;
      if (current !== 'memories' || request !== navigation || Paper.isOpen()) return;
      photos = memory.photos || [];
      index = 0;
      touchStart = null;
      $('#momentDate').textContent = memory.date ? fmt(memory.date) : '';
      title.textContent = fmt(memory.title);
      sheet.hidden = !memory.date && !memory.paragraphs.length;
      $('#momentNote').replaceChildren(...memory.paragraphs.map((p) => h('p', { text: fmt(p) })));
      renderPhoto();
      opener = button;
      dialog.showModal();
      contents.scrollTop = 0;
    });
    box.append(button);
  });
  const sec = $('#secretPrint');
  if (store.get('print') === '1') sec.classList.add('found');
  sec.addEventListener('click', () => {
    if (Paper.isOpen()) return;
    store.set('print', '1'); sec.classList.add('found');
    Sound.chime(); Cat.startle({ msg: '!' });
    const reaction = setTimeout(() => Cat.affection(true), 1000);
    Paper.show({ ...CONTENT.secretPrint, from: sec, after: () => {
      clearTimeout(reaction);
      Cat.affection(false);
    } });
  });
}

/* ----- section: Reasons ----- */
const Reasons = (() => {
  const notes = DAFFA_REASONS;
  const note = $('#reasonNote'), front = $('#reasonText'), next = $('.reason-note-next', note);
  const page = $('.reason-note-page', note), showAll = $('#showReasons');
  const underside = $('.reason-note-underside', page);
  const book = $('#allReasons'), list = $('#reasonList'), announcement = $('#reasonAnnouncement');
  let index = 0, flipping = false, timer;

  front.textContent = notes[index];
  showAll.textContent = `Want to read all ${notes.length} reasons?`;

  function sync() {
    clearTimeout(timer);
    if (current !== 'reasons') {
      if (book.open) book.close();
      return;
    }
    if (flipping || book.open || document.hidden) return;
    const hold = clamp(1900 + notes[index].length * 10, 2000, 2350);
    timer = setTimeout(() => advance(false), hold);
  }

  async function advance(manual) {
    if (flipping || current !== 'reasons' || book.open) return;
    clearTimeout(timer);
    flipping = true;
    index = (index + 1) % notes.length;
    const reason = notes[index];
    if (manual) { Sound.rustle(); Cat.curious(1); }
    if (!REDUCED) {
      next.textContent = reason;
      note.classList.add('turning');
      const timing = { duration: 630, easing: 'cubic-bezier(.4,.08,.3,1)', fill: 'both' };
      const flip = page.animate([
        { transform: 'rotateX(0deg)' },
        { transform: 'rotateX(86deg)', offset: .73 },
        { transform: 'rotateX(114deg)' },
      ], timing);
      const fade = underside.animate([
        { opacity: 1 }, { opacity: 1, offset: .73 }, { opacity: 0 },
      ], timing);
      await flip.finished.catch(() => {});
      front.textContent = reason;
      note.classList.remove('turning');
      flip.cancel();
      fade.cancel();
    } else {
      front.textContent = reason;
    }
    if (manual && current === 'reasons' && !book.open) announcement.textContent = `Daffa is ${reason}.`;
    flipping = false;
    sync();
  }

  function buildList() {
    if (list.childElementCount) return;
    const entries = notes.map((reason) => h('li', { text: reason }));
    list.replaceChildren(...entries);
    if (REDUCED || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((changes) => {
      const incoming = changes.filter((change) => change.isIntersecting);
      incoming.forEach(({ target }, i) => {
        observer.unobserve(target);
        if (!REDUCED) target.animate([
          { opacity: 0, transform: 'translateY(9px)' },
          { opacity: 1, transform: 'none' },
        ], { duration: 330, delay: Math.min(i, 8) * 38, easing: 'ease-out', fill: 'backwards' });
      });
    }, { root: $('.reason-book-scroll'), threshold: .1 });
    entries.forEach((entry) => observer.observe(entry));
  }

  note.addEventListener('click', () => advance(true));
  showAll.addEventListener('click', () => {
    if (book.open) return;
    buildList();
    book.showModal();
    sync();
  });
  book.addEventListener('close', sync);
  document.addEventListener('visibilitychange', sync);
  return { sync };
})();

/* ----- section: The moment I knew ----- */
const Clips = (() => {
  const pair = $('#clipPair'), retry = $('#clipStart'), error = $('#clipError');
  const videos = [];
  let active = false, waiting = false, playback = 0;

  function start() {
    waiting = false;
    error.hidden = true;
    retry.hidden = true;
    const request = ++playback;
    Promise.allSettled(videos.map((video) => video.play())).then((results) => {
      if (!active || request !== playback || results.every((result) => result.status === 'fulfilled')) return;
      videos.forEach((video) => video.pause());
      if (videos.every((video) => !video.error)) retry.hidden = false;
    });
  }

  function autoplay() {
    if (waiting && videos.every((video) => video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA)) start();
  }

  function render() {
    CONTENT.letters.clips.forEach((clip, i) => {
      const captionId = `clipCaption${i + 1}`;
      const video = h('video', {
        playsinline: true, muted: true, loop: true, preload: 'none', poster: `assets/videos/${clip.poster}`,
        'aria-labelledby': captionId,
      });
      video.muted = true;
      video.dataset.src = `assets/videos/${encodeURIComponent(clip.file)}`;
      video.addEventListener('canplay', autoplay);
      video.addEventListener('error', () => {
        if (!active) return;
        waiting = false;
        videos.forEach((item) => item.pause());
        error.textContent = 'One of the videos couldn?t load.';
        error.hidden = false;
      });
      videos.push(video);
      const print = h('figure', { class: clip.portrait ? 'clip-print portrait' : 'clip-print' },
        h('div', { class: 'clip-frame' }, video),
        h('figcaption', { id: captionId, text: clip.caption }));
      if (i === 0) pair.prepend(print);
      else pair.append(print);
    });
    retry.addEventListener('click', start);
  }

  function setActive(visible) {
    if (active === visible) return;
    active = visible;
    waiting = visible;
    if (visible) {
      videos.forEach((video) => {
        if (video.hasAttribute('src')) return;
        video.preload = 'auto';
        video.src = video.dataset.src;
      });
      autoplay();
    } else {
      ++playback;
      videos.forEach((video) => {
        video.pause();
        video.currentTime = 0;
      });
      retry.hidden = true;
      error.hidden = true;
    }
  }

  return { render, setActive };
})();

/* ----- section: Surprise (play with the cat until it has caught the laser enough times) ----- */
const Game = (() => {
  const need = CONTENT.surprise.catches;
  let caught = 0, done = false;
  const meter = $('#meter');
  const play = $('#laserPlay');
  const reread = $('#openFinalLetter'), hint = $('#laserHint');
  for (let i = 0; i < need; i++) meter.append(svgIcon('i-paw', 'p'));
  function openLetter() {
    if (!done || current !== 'surprise') return;
    if (Paper.show({ ...CONTENT.surprise.letter, from: reread, finale: true })) Sound.rustle();
  }
  reread.addEventListener('click', openLetter);

  function refresh() {
    $$('svg', meter).forEach((s, i) => s.classList.toggle('on', i < caught || done));
    $('#meterText').textContent = done ? fmt(CONTENT.surprise.doneText) : fmt(CONTENT.surprise.progressText, { n: caught, total: need });
    play.disabled = done;
    hint.hidden = done;
    reread.hidden = !done;
  }
  async function finish() {
    const focusReread = document.activeElement === play;
    done = true;
    refresh();
    if (focusReread) reread.focus({ preventScroll: true });
    const request = navigation;
    Sound.chime();
    if (!REDUCED) await wait(420);
    if (current !== 'surprise' || request !== navigation) return;
    openLetter();
  }
  function onCatch(request) {
    if (request !== navigation || current !== 'surprise' || done) return;
    caught++;
    if (caught >= need) finish();
    else { Cat.say(`${caught} / ${need}`, 1200); refresh(); }
  }
  const pending = [];
  let aiming = false;

  async function place(x, y) {
    if (done || current !== 'surprise' || pending.length >= need - caught) return;
    pending.push({ x, y, request: navigation });
    if (aiming) return;
    aiming = true;
    try {
      while (pending.length && !done) {
        const point = pending.shift();
        if (current !== 'surprise' || point.request !== navigation) continue;
        Laser.place(point.x, point.y);
        Cat.activity();
        const outcome = await Cat.catchAt(point.x, point.y, {
          sure: true,
          force: true,
          onContact: (hit) => { if (hit) onCatch(point.request); },
        });
        if (outcome === 'far' && current === 'surprise' && point.request === navigation) {
          Cat.say('A little closer!', 1200);
        }
      }
    } finally {
      pending.length = 0;
      Laser.clearPlacement();
      aiming = false;
    }
  }
  function tryPlace(x, y) {
    if (done || current !== 'surprise') return false;
    const r = Cat.rect();
    place(x, Math.min(y, r.top + r.height * .97));
    return true;
  }
  play.addEventListener('click', () => {
    const r = Cat.rect();
    place(r.left + r.width * .08, r.top + r.height * .72);
  });
  function reset() {
    pending.length = 0;
    Laser.clearPlacement();
    caught = 0;
    done = false;
    refresh();
  }
  return { reset, tryPlace };
})();

/* ==========================================================================
   8. INPUT
   ========================================================================== */
const NO_CATCH = 'button, a, input, textarea, select, summary, [role="button"], .modal, dialog';
let recentClicks = [];
let touchTap;

function onMove(e) {
  const moved = Math.hypot(e.clientX - ptr.x, e.clientY - ptr.y);
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.type = e.pointerType || 'mouse';
  ptr.seen = true; ptr.visible = true; ptr.lastMove = performance.now();
  if (ptr.type === 'mouse') document.body.classList.add('cursor-laser'); else document.body.classList.remove('cursor-laser');
  if (moved > 6) Cat.activity();
  if (e.target && e.target.id === 'petZone') Cat.stroke(moved);
}
function playAtPointer(e, target = e.target) {
  onMove(e);
  Cat.activity();
  if (current === 'intro') return;
  if (e.button > 0 || target?.closest?.(NO_CATCH)) return;
  const id = target?.id;
  if (id === 'noseZone') { Cat.boop(); return; }
  if (Game.tryPlace(e.clientX, e.clientY)) return;
  if (id === 'petZone') { Cat.poke(); return; }
  const now = performance.now();
  recentClicks = recentClicks.filter((x) => now - x < 1000); recentClicks.push(now);
  if (recentClicks.length >= 6) { recentClicks = []; Cat.startle({ msg: '?!' }); return; }  // too many clicks: the cat is startled
  Cat.catchAt(e.clientX, e.clientY);
}

addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'touch') onMove(e);
  if (touchTap?.id === e.pointerId && Math.hypot(e.clientX - touchTap.x, e.clientY - touchTap.y) > 12) touchTap = null;
}, { passive: true });
addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'touch') { playAtPointer(e); return; }
  touchTap = e.isPrimary && current !== 'intro' && !e.target.closest?.(NO_CATCH) &&
    !Paper.isOpen() && !$('dialog[open]')
    ? { id: e.pointerId, x: e.clientX, y: e.clientY, target: e.target }
    : null;
});
addEventListener('pointerup', (e) => {
  if (touchTap?.id === e.pointerId) {
    const { x, y, target } = touchTap;
    touchTap = null;
    if (Math.hypot(e.clientX - x, e.clientY - y) <= 12) playAtPointer(e, target);
  }
  if (e.pointerType !== 'mouse') Laser.touchEnd();
});
addEventListener('pointercancel', (e) => {
  if (touchTap?.id === e.pointerId) touchTap = null;
  Laser.touchEnd();
});
document.documentElement.addEventListener('pointerleave', () => { ptr.visible = false; });
addEventListener('keydown', () => Cat.activity());
document.addEventListener('visibilitychange', () => { if (!document.hidden) Cat.activity(); });

/* ==========================================================================
   9. BOOT
   ========================================================================== */
function bindStageFades(stage) {
  const phone = matchMedia('(max-width: 760px), (max-height: 540px) and (pointer: coarse)');
  function update() {
    const maxScroll = stage.scrollHeight - stage.clientHeight;
    const scrollable = phone.matches && maxScroll > 1 && getComputedStyle(stage).overflowY === 'auto';
    stage.classList.toggle('fade-top', scrollable && stage.scrollTop > 1);
    stage.classList.toggle('fade-bottom', scrollable && stage.scrollTop < maxScroll - 1);
  }
  stage.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update, { passive: true });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    Object.values(views).forEach((view) => observer.observe(view));
  }
  update();
}

function boot() {
  $$('[data-text]').forEach((el) => { el.textContent = fmt(getPath(CONTENT, el.dataset.text) ?? ''); });

  VIEWS.forEach((v) => { views[v] = document.getElementById(v); });
  renderFirstDate(); renderMemories(); Clips.render();
  bindOpeningQuestion();
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go, b)));
  $('.skip').addEventListener('click', (event) => { event.preventDefault(); $('#stage').focus(); });
  addEventListener('popstate', () => {
    ++navigation;
    if (current === route()) return;
    Paper.close(false);
    showView(route());
  });

  const toggle = $('#soundToggle');
  const updateSoundToggle = (on) => {
    toggle.setAttribute('aria-pressed', String(on));
    toggle.setAttribute('aria-label', on ? 'Sound on (click to mute)' : 'Sound off (click to unmute)');
  };
  updateSoundToggle(Sound.init());
  for (const event of ['pointerdown', 'pointerup', 'click', 'keydown']) {
    addEventListener(event, Sound.unlock, { capture: true, passive: true });
  }
  toggle.addEventListener('click', () => {
    const on = Sound.toggle();
    updateSoundToggle(on);
    if (on) { Sound.chime(); Cat.say(fmt(CONTENT.catSays.sound), 1400); }
  });
  $('#petBtn').addEventListener('click', () => Cat.poke());

  Cat.init();
  showView(route(), true);
  bindStageFades($('#stage'));
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min((now - last) / 1000, 1 / 20); last = now;
    Cat.update(dt, now); Laser.update(now); Decor.update(dt, now);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  setTimeout(() => { if (current === 'home' && Cat.isFree() && !Paper.isOpen()) Cat.intro(); }, 400);
}
boot();
})();
