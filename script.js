/* ====================================================
   DATA
==================================================== */
const QUOTES = [
  "The most interesting conversations happen inside your own head.",
  "We mistake movement for progress and busyness for meaning.",
  "What you avoid tells you more about yourself than what you pursue.",
  "Empathy is exhausting. That's why it's rare.",
];

const POSTS = [
  {
    id: 1, cat: "Poem",
    title: "A Seedling",
    date: "April 27, 2026",
    pages: [
      `<div class="poem-line">It is not everyday that a life beneath the soil rises</div>
       <div class="poem-line">the one apparently non-existent the other day</div>
       <div class="poem-line">stands tall and steady today</div>
       <div class="poem-line">until this day came, until the sun shone</div>
       <div class="poem-line">only the blood was swagger and dull were the bones</div>
       <div class="poem-line">the days went by draped in shivering nights</div>
       <div class="poem-line">wishing upon the patience to hold</div>
       <div class="poem-line">and now they passes with a glimpse</div>
       <div class="poem-line">to see the truth has not withered as I behold</div>
       <div class="sep">· · ·</div>
       <div class="star-rating" id="starRating1">
         <p class="star-label">Rate this poem</p>
         <div class="stars">
           <span class="star" data-value="1" onclick="rateStar(1,1)">★</span>
           <span class="star" data-value="2" onclick="rateStar(1,2)">★</span>
           <span class="star" data-value="3" onclick="rateStar(1,3)">★</span>
           <span class="star" data-value="4" onclick="rateStar(1,4)">★</span>
           <span class="star" data-value="5" onclick="rateStar(1,5)">★</span>
         </div>
         <p class="star-thanks" id="starThanks1" style="display:none">Thank you for your rating ✦</p>
       </div>`
    ]
  },
  {
    id: 2, cat: "Poem",
    title: "Rain",
    date: "August 23, 2026",
    pages: [
      `<div class="poem-line">The clouds settle the skies rattle</div>
       <div class="poem-line">Once the drooping eyes</div>
       <div class="poem-line">Now stares the mighty rise</div>
       <div class="poem-line">Hovering without the columns and beams</div>
       <div class="poem-line">Breaking the laws in dreadful schemes</div>
       <div class="poem-line">I saw an ocean above curved around</div>
       <div class="poem-line">Serene blue and amply sound</div>
       <div class="poem-line">Unlike the seas that tumble ashore</div>
       <div class="poem-line">it seemed like a stage of puppetry</div>
       <div class="poem-line">where characters melted into dreamy shapes evermore</div>
       <div class="sep">· · ·</div>
       <div class="poem-line">Now the sky's riled up to rival the seas,</div>
       <div class="poem-line">The darkening clouds and thunderous gaze</div>
       <div class="poem-line">Rains upon those who had lain a sage</div>
       <div class="poem-line">Charging up the ground for a new age</div>
       <div class="poem-line">while silencing those who can't stand its rage</div>
       <div class="sep">· · ·</div>
       <div class="star-rating" id="starRating2">
         <p class="star-label">Rate this poem</p>
         <div class="stars">
           <span class="star" data-value="1" onclick="rateStar(2,1)">★</span>
           <span class="star" data-value="2" onclick="rateStar(2,2)">★</span>
           <span class="star" data-value="3" onclick="rateStar(2,3)">★</span>
           <span class="star" data-value="4" onclick="rateStar(2,4)">★</span>
           <span class="star" data-value="5" onclick="rateStar(2,5)">★</span>
         </div>
         <p class="star-thanks" id="starThanks2" style="display:none">Thank you for your rating ✦</p>
       </div>`
    ]
  },
];

/* ====================================================
   STATE
==================================================== */
let currentPages = [];
let currentLeftHTML = '';
let currentPage = 0;

/* ====================================================
   HELPERS — set page content (NO page numbers)
==================================================== */
function setLeft(html) {
  const el = document.getElementById('pageL');
  el.innerHTML = `<div class="pg-prog"><div class="pg-prog-fill" id="progFill"></div></div>${html}`;
}

function setRight(html, animate) {
  const el = document.getElementById('pageR');
  if (animate) {
    el.classList.remove('flip-in');
    void el.offsetWidth;
    el.classList.add('flip-in');
  }
  el.innerHTML = `<div class="right-inner">${html}</div>`;
  el.scrollTop = 0;
  updateProg();
}

function updateFlipNav() {
  const nav = document.getElementById('flipNav');
  const total = currentPages.length;
  if (total <= 1) { nav.style.display = 'none'; return; }
  nav.style.display = 'flex';
  document.getElementById('btnPrev').disabled = (currentPage === 0);
  document.getElementById('btnNext').disabled = (currentPage === total - 1);
  document.getElementById('flipInfo').textContent = `${currentPage + 1} / ${total}`;
}

function updateProg() {
  const p = document.getElementById('pageR');
  const f = document.getElementById('progFill');
  if (!p || !f) return;
  const pct = p.scrollHeight > p.clientHeight ? (p.scrollTop / (p.scrollHeight - p.clientHeight)) * 100 : 100;
  f.style.width = Math.round(pct) + '%';
}

/* ====================================================
   PAGE FLIP
==================================================== */
function flipPage(dir) {
  const next = currentPage + dir;
  if (next < 0 || next >= currentPages.length) return;
  currentPage = next;
  setRight(currentPages[currentPage], true);
  updateFlipNav();
}

/* ====================================================
   OPEN SECTION
==================================================== */
function openSection(key, pushHash = true) {
  if (pushHash) setHash(key);

  const homePages = [
    `<div class="ch-title">A space where ideas wander freely.</div>
     <div class="ch-text">Hello. I'm Arya — a wanderer of thoughts, an observer of the ordinary. I've always believed the most profound things hide in plain sight: in a crowded bus, in a stranger's laugh, in the pause before someone speaks.</div>
     <div class="ch-text">This space is my attempt to give words to those moments. Not to explain them — explanation kills wonder — but to sit with them.</div>
     <div class="tod"><p>"${QUOTES[Math.floor(Math.random() * QUOTES.length)]}"</p></div>
     <div class="sep">· · ·</div>
     <p style="font-family:'DM Sans',sans-serif;font-size:0.68rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--ink-light);margin-bottom:0.5rem;">Letters to your inbox</p>
     <div class="nl"><input type="email" placeholder="your@email.com" id="nlE"><button onclick="sub()">Subscribe</button></div>`
  ];

  const blogPages = [
    `<div class="ch-title">Writings</div>
     <div class="ch-text" style="margin-bottom:1rem;">A collection of words, waiting to be read.</div>
     ${POSTS.map(p => `<div class="post-card" onclick="readPost(${p.id})">${postCardInner(p)}</div>`).join('')}`
  ];

  const SECTIONS = {
    home: {
      lEye: "Welcome", lH: "Storyrap", lSub: "A Personal Library", lBig: "S",
      lQ: '"The most interesting conversations happen inside your own head. Here, we have them out loud."',
      rOrn: "Begin Here", pages: homePages
    },
    blog: {
      lEye: "Essays", lH: "The Blog", lSub: "Vol. I", lBig: "B",
      lQ: '"Writing is how I prove to myself that the moment happened. That I was awake."',
      rOrn: "All Essays", pages: blogPages
    },
    thoughts: {
      lEye: "Featured", lH: "A Seedling", lSub: "Poem", lBig: "✦",
      lQ: '"It is not everyday that a life beneath the soil rises"',
      rOrn: "Featured Poem",
      pages: POSTS[0].pages.map((pg, i) => i === 0 ? `<div class="ch-title">${POSTS[0].title}</div>${pg}` : pg)
    },
    about: {
      lEye: "Memoir", lH: "About", lSub: "I – IV", lBig: "A",
      lQ: '"I grew up in a noisy city with a quiet mind."',
      rOrn: "The Writer",
      pages: [
        `<div class="ch-title">I write to understand, not to conclude.</div>
               <div class="ch-text">I'm Arya. I grew up watching people too carefully. I was the kid at the dinner table who went quiet — not from boredom, but from observation.</div>
               <div class="ch-pull">Writing is excavation. You write to find out what you already know but haven't admitted yet.</div>`,
        `<div class="ch-text">Storyrap was born from a simple frustration: I couldn't find writing that felt honest. Most content performed intelligence rather than actually thinking.</div>
               <div class="stats"><div><span class="stat-n">47</span><span class="stat-l">Essays Written</span></div><div><span class="stat-n">4yr</span><span class="stat-l">Of Writing</span></div><div><span class="stat-n">∞</span><span class="stat-l">Questions Left</span></div></div>`
      ]
    },
    contact: {
      lEye: "Letters", lH: "Contact", lSub: "Open", lBig: "C",
      lQ: '"I read everything, even if I don\'t reply to everything."',
      rOrn: "Write to Me",
      pages: [
        `<div class="ch-title">Let's think together.</div>
                 <div class="ch-text" style="margin-bottom:1rem;">A thought you can't shake? Send it.</div>
                 <div class="bf"><label>Your name</label><input type="text" placeholder="What do they call you?" id="cN"></div>
                 <div class="bf"><label>Email</label><input type="email" placeholder="your@email.com" id="cE"></div>
                 <div class="bf"><label>Your thought</label><textarea placeholder="Write freely. Don't edit yourself." id="cM"></textarea></div>
                 <button class="bb" onclick="sendMsg()">Send it →</button>
                 <div style="margin-top:1rem;padding-top:0.8rem;border-top:0.5px solid rgba(0,0,0,0.08);">
                 <p style="font-family:'DM Sans',sans-serif;font-size:0.68rem;color:var(--ink-light);">hello@storyrap.blog &nbsp;·&nbsp; @storyrap_writes</p></div>`
      ]
    },
  };

  const s = SECTIONS[key];
  if (!s) return;

  currentPages = s.pages;
  currentPage = 0;
  currentLeftHTML = buildLeft(s.lEye, s.lH, `Storyrap · ${s.lSub}`, s.lQ, s.lBig);
  setLeft(currentLeftHTML);
  setRight(`<div class="ch-orn">${s.rOrn}</div>${s.pages[0]}`, false);
  updateFlipNav();
  document.getElementById('overlay').classList.add('open');
}

/* ====================================================
   READ POST
==================================================== */
function readPost(id, pushHash = true) {
  const p = POSTS.find(x => x.id === id);
  if (!p) return;
  if (pushHash) setHash(`post/${id}`);

  currentPages = p.pages.map((pg, i) =>
    i === 0
      ? `<button class="back-btn" onclick="openSection('blog')">← Back</button>
         <button class="share-btn" onclick="sharePost(${p.id})">⤴ Share</button>
         <div class="ch-title">${p.title}</div>
         <p class="post-date-line">${p.date}</p>${pg}`
      : pg
  );
  currentPage = 0;
  currentLeftHTML = buildLeft(p.cat, p.title, p.date, '', '✦');
  setLeft(currentLeftHTML);
  setRight(currentPages[0], true);
  updateFlipNav();
  document.getElementById('overlay').classList.add('open');
}

/* ====================================================
   BUILD LEFT PAGE (no page numbers)
==================================================== */
function buildLeft(eye, heading, sub, quote, big) {
  return `
    <div class="left-inner">
      <div>
        <p class="left-eye">${eye}</p>
        <h2 class="left-h">${heading}</h2>
        <p class="left-sub">Storyrap &nbsp;·&nbsp; ${sub}</p>
        <p class="left-q">${quote}</p>
      </div>
    </div>
    <div class="left-big">${big}</div>
  `;
}

function postCardInner(p) {
  return `<p class="post-t">${p.title}</p>
          <p class="post-date-sub">${p.date}</p>`;
}

/* ====================================================
   CLOSE
==================================================== */
function closeBook() {
  document.getElementById('overlay').classList.remove('open');
  currentPages = []; currentPage = 0;
  clearHash();
}

function handleOvClick(e) {
  if (e.target === document.getElementById('overlay')) closeBook();
}

function onScroll() { updateProg(); }

/* ====================================================
   HASH-BASED ROUTING — sandbox-safe (no pushState)
==================================================== */
let _suppressHashChange = false;

function setHash(hash) {
  _suppressHashChange = true;
  try { location.hash = hash; } catch (e) { }
  setTimeout(() => { _suppressHashChange = false; }, 80);
}

function clearHash() {
  _suppressHashChange = true;
  try { location.hash = ''; } catch (e) { }
  setTimeout(() => { _suppressHashChange = false; }, 80);
}

function routeFromHash() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) return;
  if (hash.startsWith('post/')) {
    const id = parseInt(hash.split('/')[1]);
    if (!isNaN(id)) readPost(id, false);
  } else {
    const valid = ['home', 'blog', 'thoughts', 'about', 'contact'];
    if (valid.includes(hash)) openSection(hash, false);
  }
}

// Use hashchange (works in sandboxed iframes; popstate does not)
window.addEventListener('hashchange', () => {
  if (_suppressHashChange) return;
  const hash = window.location.hash.replace('#', '');
  if (!hash) {
    closeBookSilent();
  } else if (hash.startsWith('post/')) {
    const id = parseInt(hash.split('/')[1]);
    if (!isNaN(id)) readPost(id, false);
  } else {
    const valid = ['home', 'blog', 'thoughts', 'about', 'contact'];
    if (valid.includes(hash)) openSection(hash, false);
    else closeBookSilent();
  }
});

function closeBookSilent() {
  document.getElementById('overlay').classList.remove('open');
  currentPages = []; currentPage = 0;
}

/* ====================================================
   SHARE POST
==================================================== */
function sharePost(id) {
  const url = window.location.origin + window.location.pathname + `#post/${id}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => toast('Link copied to clipboard ✦'));
  } else {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = url; document.body.appendChild(ta);
    ta.select(); document.execCommand('copy');
    document.body.removeChild(ta);
    toast('Link copied to clipboard ✦');
  }
}

/* ====================================================
   SEARCH
==================================================== */
function handleSearch(val) {
  const q = val.trim().toLowerCase();
  const clear = document.getElementById('searchClear');
  const box = document.getElementById('searchResults');

  clear.style.display = q ? 'block' : 'none';

  if (!q) { box.style.display = 'none'; return; }

  const matches = POSTS.filter(p => {
    return (
      p.title.toLowerCase().includes(q) ||
      p.cat.toLowerCase().includes(q)
    );
  });

  if (matches.length === 0) {
    box.innerHTML = `<div class="search-no-results">Nothing found for "<em>${val}</em>"</div>`;
  } else {
    box.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="pickSearchResult(${p.id})">
        <div class="sri-body">
          <p class="sri-cat">✦ ${p.cat}</p>
          <p class="sri-title">${p.title}</p>
          <p class="sri-excerpt">${p.date}</p>
        </div>
      </div>
    `).join('');
  }
  box.style.display = 'block';
}

function pickSearchResult(id) {
  clearSearch();
  readPost(id);
}

function clearSearch() {
  const inp = document.getElementById('searchInput');
  const box = document.getElementById('searchResults');
  const clear = document.getElementById('searchClear');
  if (inp) inp.value = '';
  if (box) box.style.display = 'none';
  if (clear) clear.style.display = 'none';
}

// Close search dropdown when clicking outside
document.addEventListener('click', e => {
  const wrap = document.getElementById('searchResults');
  const inp = document.getElementById('searchInput');
  if (wrap && inp && !inp.contains(e.target) && !wrap.contains(e.target)) {
    wrap.style.display = 'none';
  }
});

/* ====================================================
   FORMS
==================================================== */
function sub() {
  const e = document.getElementById('nlE');
  if (!e || !e.value.includes('@')) { toast('Please enter a valid email.'); return; }
  e.value = ''; toast('Welcome to the quiet. You\'re subscribed ✦');
}

function sendMsg() {
  const n = document.getElementById('cN'), e = document.getElementById('cE'), m = document.getElementById('cM');
  if (!n || !e || !m || !n.value.trim() || !e.value.trim() || !m.value.trim()) { toast('Please fill in all fields.'); return; }
  n.value = ''; e.value = ''; m.value = '';
  toast('Your letter has been sent ✦');
}

/* ====================================================
   TOAST
==================================================== */
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

/* ====================================================
   KEYBOARD
==================================================== */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const box = document.getElementById('searchResults');
    if (box && box.style.display !== 'none') { box.style.display = 'none'; return; }
    closeBook();
  }
  if (e.key === 'ArrowRight' && currentPages.length > 1) flipPage(1);
  if (e.key === 'ArrowLeft' && currentPages.length > 1) flipPage(-1);
});

document.querySelectorAll('.book').forEach(b => {
  b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') b.click(); });
});

/* ====================================================
   STAR RATING
==================================================== */
function rateStar(postId, rating) {
  const container = document.getElementById(`starRating${postId}`);
  if (!container) return;
  const stars = container.querySelectorAll('.star');
  stars.forEach(s => {
    const val = parseInt(s.getAttribute('data-value'));
    s.classList.toggle('on', val <= rating);
    s.style.pointerEvents = 'none';
  });
  const thanks = document.getElementById(`starThanks${postId}`);
  if (thanks) thanks.style.display = 'block';
  toast(`You rated this ${rating} out of 5 ✦`);
}

/* ====================================================
   BOOT — read hash on load
==================================================== */
window.addEventListener('DOMContentLoaded', routeFromHash);