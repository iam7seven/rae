/* ─────────────────────────────────────────────────────────────
   SCENES  — exact text from the letter, with decorations
───────────────────────────────────────────────────────────── */
const SCENES = [

  /* 01 · hi twin */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.012) 0%, transparent 60%)',
    deco: ['hearts', 'confetti'],
    dur: 5200,
    html: `
      <div class="ln orn" data-d="0">── ♡ ──</div>
      <div class="g1"></div>
      <div class="ln t-hero pulse" data-d="300">hi twin! <span class="hb">♡</span></div>
      <div class="g2"></div>
      <div class="ln t-label" data-d="950">a letter from olga &nbsp;·&nbsp; 3 · 15 · 26</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="1200">✧</div>
      <svg class="svg-deco" style="bottom:12%;left:8%;width:120px;height:50px" viewBox="0 0 120 50">
        <path class="draw" d="M5 40 Q25 10 45 30 Q65 50 85 20 Q105 0 115 25"/>
      </svg>
      <svg class="svg-deco" style="top:14%;right:8%;width:100px;height:40px" viewBox="0 0 100 40">
        <path class="draw" d="M5 20 Q25 5 50 20 Q75 35 95 15"/>
      </svg>
    `
  },

  /* 02 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.01) 0%, transparent 60%)',
    deco: ['swirl'],
    dur: 5500,
    html: `
      <div class="ln t-label" data-d="0">long ass paragraph coming through &gt;:&lt;</div>
      <div class="g2"></div>
      <div class="ln t-body slide-left" data-d="700">this is not because u like receiving a letter, but because i also</div>
      <div class="g1"></div>
      <div class="ln t-display glow" data-d="1600">really want you to know how much i treasure our friendship.</div>
      <div class="g2"></div>
      <div class="ln orn" data-d="2200">❀</div>
    `
  },

  /* 03 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.012) 0%, transparent 60%)',
    deco: ['stars'],
    dur: 5500,
    html: `
      <div class="ln orn" data-d="0">✧ ── ✧</div>
      <div class="g1"></div>
      <div class="ln t-label" data-d="200">first, i want to thank you.</div>
      <div class="g2"></div>
      <div class="ln t-display scale" data-d="700">"grateful" is not even enough to explain how thankful i am</div>
      <div class="ln t-display" data-d="1600">to have someone like you in my life.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="2200">✧</div>
    `
  },

  /* 04 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.008) 0%, transparent 60%)',
    dur: 5000,
    html: `
      <div class="ln t-body" data-d="0">you are someone who still shows up</div>
      <div class="g1"></div>
      <div class="ln t-display" data-d="900">even when you have your own problems to deal with.</div>
      <div class="g2"></div>
      <div class="ln orn" data-d="1600">── ♡ ──</div>
      <svg class="svg-deco" style="bottom:18%;right:10%;width:80px;height:80px" viewBox="0 0 80 80">
        <path class="draw" d="M40 15 C50 5, 65 10, 60 25 C55 38, 40 50, 40 50 C40 50, 25 38, 20 25 C15 10, 30 5, 40 15Z"/>
      </svg>
    `
  },

  /* 05 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.008) 0%, transparent 60%)',
    dur: 5200,
    html: `
      <div class="ln orn" data-d="0">· · ·</div>
      <div class="g1"></div>
      <div class="ln t-body slide-left" data-d="300">you are someone who listens attentively</div>
      <div class="g1"></div>
      <div class="ln t-display" data-d="900">and someone who made me realize that silence is not always awkward.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="1700">· · ·</div>
    `
  },

  /* 06 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.012) 0%, transparent 60%)',
    deco: ['stars'],
    dur: 5800,
    html: `
      <div class="ln t-body" data-d="0">you are also the kind of person</div>
      <div class="g1"></div>
      <div class="ln t-display glow" data-d="800">who makes everyone feel included, seen, and valued.</div>
      <div class="g2"></div>
      <div class="ln t-label" data-d="1900">I appreciate everything you do for our friendship, whether it's a small gesture or big effort.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="2500">✧ ✧ ✧</div>
    `
  },

  /* 07 · LUCKY */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.025) 0%, transparent 60%)',
    deco: ['confetti', 'hearts', 'swirl'],
    dur: 5000,
    html: `
      <div class="ln orn-lg" data-d="0">✦</div>
      <div class="g1"></div>
      <div class="ln t-shout pulse" data-d="200">I AM SO SO SO LUCKY</div>
      <div class="g1"></div>
      <div class="ln t-shout glow" data-d="700">2 HAVE A FRIEND LIKE Ü!</div>
      <div class="g1"></div>
      <div class="ln orn-lg" data-d="1200">✧ ✦ ✧</div>
      <svg class="svg-deco" style="top:10%;left:5%;width:130px;height:50px" viewBox="0 0 130 50">
        <path class="draw" d="M5 40 Q30 5 65 25 Q100 45 125 10"/>
      </svg>
      <svg class="svg-deco" style="bottom:10%;right:5%;width:130px;height:50px" viewBox="0 0 130 50">
        <path class="draw" d="M5 10 Q30 45 65 25 Q100 5 125 40"/>
      </svg>
    `
  },

  /* 08 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.01) 0%, transparent 60%)',
    dur: 5500,
    html: `
      <div class="ln orn" data-d="0">◇</div>
      <div class="g1"></div>
      <div class="ln t-body" data-d="300">i hope you can see yourself the way other people see you</div>
      <div class="g1"></div>
      <div class="ln t-display scale" data-d="1000">because having you in our lives is truly an honor.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="1800">◇</div>
    `
  },

  /* 09 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.01) 0%, transparent 60%)',
    deco: ['stars'],
    dur: 5000,
    html: `
      <div class="ln orn" data-d="0">✦</div>
      <div class="g1"></div>
      <div class="ln t-display" data-d="300">you are so strong and amazing,</div>
      <div class="g1"></div>
      <div class="ln t-body slide-left" data-d="900">and i hope you never let anyone make you feel otherwise.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="1600">✦</div>
    `
  },

  /* 10 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.01) 0%, transparent 60%)',
    dur: 5500,
    html: `
      <div class="ln t-body" data-d="0">I also admire how independent you are, especially at such a young age.</div>
      <div class="g2"></div>
      <div class="ln t-display" data-d="1000">you learned how to stand on your own feet early in life.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="1800">❀</div>
      <svg class="svg-deco" style="bottom:15%;left:8%;width:100px;height:60px" viewBox="0 0 100 60">
        <path class="draw" d="M10 55 L10 25 Q10 10 25 10 L40 10"/>
        <circle cx="46" cy="10" r="3" fill="none" stroke="#AAAAAA" stroke-width="1"/>
      </svg>
    `
  },

  /* 11 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.01) 0%, transparent 60%)',
    deco: ['swirl'],
    dur: 6200,
    html: `
      <div class="ln t-body" data-d="0">whenever you share stories about your elementary days, i always feel emotional —</div>
      <div class="g1"></div>
      <div class="ln t-body slide-left" data-d="1000">not because i pity you, but because i can clearly see</div>
      <div class="g1"></div>
      <div class="ln t-display glow" data-d="2000">how those experiences shaped you into the person you are today.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="2800">── ✧ ──</div>
    `
  },

  /* 12 · SOOO proud */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.02) 0%, transparent 60%)',
    deco: ['confetti', 'hearts'],
    dur: 5000,
    html: `
      <div class="ln orn-lg" data-d="0">✧ ♡ ✧</div>
      <div class="g1"></div>
      <div class="ln t-label" data-d="200">i am</div>
      <div class="g1"></div>
      <div class="ln t-hero pulse glow" data-d="500">SOOO proud of you</div>
      <div class="g2"></div>
      <div class="ln t-body" data-d="1500">for getting through all of that and becoming the person you are now.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="2200">✧</div>
    `
  },

  /* 13 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.008) 0%, transparent 60%)',
    dur: 5500,
    html: `
      <div class="ln orn" data-d="0">· · · · ·</div>
      <div class="g1"></div>
      <div class="ln t-body" data-d="300">whenever there is even a small inconvenience in my life,</div>
      <div class="ln t-body slide-left" data-d="800">for some reason you are the person i feel like running to.</div>
      <div class="g1"></div>
      <div class="ln t-body" data-d="1700">idk how to explain it exactly,</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="2300">· · · · ·</div>
    `
  },

  /* 14 · but you just get me */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.025) 0%, transparent 60%)',
    deco: ['hearts', 'confetti'],
    dur: 4500,
    html: `
      <div class="ln orn" data-d="0">── ♡ ♡ ──</div>
      <div class="g2"></div>
      <div class="ln t-hero pulse glow" data-d="400">but you just get me.</div>
      <div class="g2"></div>
      <div class="ln orn" data-d="1200">── ♡ ♡ ──</div>
      <svg class="svg-deco" style="top:22%;right:10%;width:70px;height:70px" viewBox="0 0 70 70">
        <path class="draw" d="M35 12 C42 4,54 8,50 20 C46 32,35 42,35 42 C35 42,24 32,20 20 C16 8,28 4,35 12Z"/>
      </svg>
      <svg class="svg-deco" style="bottom:22%;left:10%;width:60px;height:60px" viewBox="0 0 60 60">
        <path class="draw" d="M30 10 C36 3,46 7,43 17 C40 27,30 36,30 36 C30 36,20 27,17 17 C14 7,24 3,30 10Z"/>
      </svg>
    `
  },

  /* 15 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.008) 0%, transparent 60%)',
    dur: 5200,
    html: `
      <div class="ln t-body scale" data-d="0">i feel like no matter what i do, whether i'm right or wrong,</div>
      <div class="g1"></div>
      <div class="ln t-display" data-d="1000">i can always come to you and you'll listen without judging me.</div>
      <div class="g2"></div>
      <div class="ln orn" data-d="1800">── ♡ ──</div>
    `
  },

  /* 16 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.008) 0%, transparent 60%)',
    dur: 6000,
    html: `
      <div class="ln orn" data-d="0">✧</div>
      <div class="g1"></div>
      <div class="ln t-body" data-d="300">i'm always happy whenever we get drunk or tipsy together</div>
      <div class="ln t-body slide-left" data-d="800">because i feel like that is the only time</div>
      <div class="g1"></div>
      <div class="ln t-display" data-d="1700">i'm able to express my feelings more openly.</div>
      <div class="g1"></div>
      <div class="ln t-label" data-d="2700">my sober self is too shy lol!</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="3200">✧</div>
    `
  },

  /* 17 · twin */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.012) 0%, transparent 60%)',
    deco: ['twins', 'swirl'],
    dur: 5500,
    html: `
      <div class="ln orn" data-d="0">◯ ── ◯</div>
      <div class="g1"></div>
      <div class="ln t-body" data-d="400">we both did not really get to experience a complete family growing up.</div>
      <div class="g2"></div>
      <div class="ln t-display glow" data-d="1000">So calling each other twin really make sense HEHE</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="2000">◯ ── ◯</div>
    `
  },

  /* 18 */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.008) 0%, transparent 60%)',
    dur: 5000,
    html: `
      <div class="ln orn" data-d="0">~ ~</div>
      <div class="g1"></div>
      <div class="ln t-body scale" data-d="300">i feel so comfortable around you, even when you are being awkward sometimes</div>
      <div class="g1"></div>
      <div class="ln t-display" data-d="1000">(i actually enjoy that kind of awkwardness)</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="1800">~ ~</div>
    `
  },

  /* 19 · future */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.012) 0%, transparent 60%)',
    deco: ['stars'],
    dur: 6800,
    html: `
      <div class="ln orn-lg" data-d="0">∞</div>
      <div class="g1"></div>
      <div class="ln t-body" data-d="400">i really hope that in the future we will still be friends,</div>
      <div class="ln t-body slide-left" data-d="900">even when we have our own businesses, build our own careers,</div>
      <div class="ln t-body" data-d="1700">and have our own lives,</div>
      <div class="g2"></div>
      <div class="ln t-display glow" data-d="2600">even when we get married and have children someday.</div>
      <div class="g1"></div>
      <div class="ln orn-lg" data-d="3400">∞</div>
    `
  },

  /* 20 · can't imagine */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.02) 0%, transparent 60%)',
    deco: ['hearts', 'confetti'],
    dur: 4500,
    html: `
      <div class="ln orn" data-d="0">⟡ ── ⟡</div>
      <div class="g1"></div>
      <div class="ln t-display scale" data-d="300">i hope we will stay connected</div>
      <div class="g1"></div>
      <div class="ln t-hero pulse glow" data-d="900">because i honestly can't imagine cutting ties with U!</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="1800">⟡ ── ⟡</div>
    `
  },

  /* 21 · existence */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.015) 0%, transparent 60%)',
    deco: ['stars', 'swirl'],
    dur: 6500,
    html: `
      <div class="ln orn" data-d="0">✿</div>
      <div class="g1"></div>
      <div class="ln t-body" data-d="300">i just want you to know that</div>
      <div class="g1"></div>
      <div class="ln t-display glow" data-d="700">your existence matters to me and to all of us.</div>
      <div class="g2"></div>
      <div class="ln t-body slide-left" data-d="1700">please keep going and keep living your life.</div>
      <div class="ln t-display" data-d="2600">there is still so much ahead of you.</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="3400">✿</div>
      <svg class="svg-deco" style="bottom:15%;right:8%;width:90px;height:70px" viewBox="0 0 90 70">
        <path class="draw" d="M10 60 Q10 20 45 10 Q80 0 80 35"/>
        <circle cx="45" cy="10" r="3" fill="none" stroke="#AAAAAA" stroke-width="1"/>
      </svg>
    `
  },

  /* 22 · finale */
  {
    glow: 'radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0.03) 0%, transparent 62%)',
    deco: ['hearts', 'confetti', 'stars'],
    dur: 8500,
    html: `
      <div class="ln orn" data-d="0">✧ ── ♡ ── ✧</div>
      <div class="g1"></div>
      <div class="ln t-label" data-d="300">best wishes, TWIN!</div>
      <div class="g1"></div>
      <div class="ln t-body scale" data-d="700">i hope we both reach all the dreams we have for ourselves —</div>
      <div class="ln t-body" data-d="1400">just know that i will always be rooting for you!!!</div>
      <div class="g3"></div>
      <div class="ln t-hero pulse glow" data-d="2500">ily RAE <span class="hb">♡</span></div>
      <div class="g2"></div>
      <div class="ln t-display" data-d="3200">— Olga</div>
      <div class="g1"></div>
      <div class="ln orn" data-d="3800">✧ ── ♡ ── ✧</div>
      <svg class="svg-deco" style="top:12%;left:6%;width:120px;height:50px" viewBox="0 0 120 50">
        <path class="draw" d="M5 40 Q30 5 60 25 Q90 45 115 10"/>
      </svg>
      <svg class="svg-deco" style="top:12%;right:6%;width:120px;height:50px" viewBox="0 0 120 50">
        <path class="draw" d="M5 10 Q30 45 60 25 Q90 5 115 40"/>
      </svg>
      <svg class="svg-deco" style="bottom:12%;left:50%;transform:translateX(-50%);width:140px;height:50px" viewBox="0 0 140 50">
        <path class="draw" d="M5 25 Q35 5 70 25 Q105 45 135 25"/>
      </svg>
    `
  },

];

/* ─────────────────────────────────────────────────────────────
   ENGINE
───────────────────────────────────────────────────────────── */
const stage = document.getElementById('stage');
const pb    = document.getElementById('pb');
const ctr   = document.getElementById('ctr');
const glow  = document.getElementById('glow');

let cur = 0, paused = false, timer = null;
let progStart = 0, progDur = 0, remaining = 0;

SCENES.forEach((s, i) => {
  const el = document.createElement('div');
  el.className = 'sc';
  el.id = 'sc' + i;
  el.innerHTML = s.html;
  stage.appendChild(el);
});

function showScene(idx, restart) {
  if (restart === undefined) restart = true;
  document.querySelectorAll('.sc').forEach(function(s) { s.classList.remove('active'); });
  document.querySelectorAll('.ln').forEach(function(l) { l.classList.remove('s'); });

  var el = document.getElementById('sc' + idx);
  el.classList.add('active');

  el.querySelectorAll('.ln[data-d]').forEach(function(ln) {
    var d = parseInt(ln.getAttribute('data-d') || '0');
    setTimeout(function() { ln.classList.add('s'); }, d);
  });

  glow.style.background = SCENES[idx].glow || '';

  // Trigger decorations
  var deco = SCENES[idx].deco || [];
  if (deco.indexOf('hearts') !== -1)  setTimeout(function() { spawnHearts(5); }, 250);
  if (deco.indexOf('stars') !== -1)   setTimeout(function() { spawnStars(6); }, 350);
  if (deco.indexOf('confetti') !== -1) setTimeout(function() { spawnConfetti(18); }, 200);
  if (deco.indexOf('twins') !== -1)   setTimeout(function() { addTwinCircles(); }, 300);
  if (deco.indexOf('swirl') !== -1)   setTimeout(function() { addSwirl(); }, 400);

  // Canvas burst on emotional scenes
  if (SCENES[idx].deco && SCENES[idx].deco.length >= 2) {
    setTimeout(function() { burst(innerWidth / 2, innerHeight / 2); }, 200);
  }

  ctr.textContent = (idx + 1) + ' / ' + SCENES.length;
  if (restart) startProgress(SCENES[idx].dur);
}

function startProgress(dur) {
  progDur = dur; remaining = dur;
  progStart = performance.now();
  clearTimeout(timer);
  pb.style.transition = 'none';
  pb.style.width = '0%';
  requestAnimationFrame(function() {
    pb.style.transition = 'width ' + dur + 'ms linear';
    pb.style.width = '100%';
  });
  if (!paused) timer = setTimeout(advance, dur);
}

function advance() {
  if (cur < SCENES.length - 1) { cur++; showScene(cur); }
}

document.getElementById('bplay').onclick = function() {
  paused = !paused;
  document.getElementById('bplay').textContent = paused ? 'play' : 'pause';
  if (paused) {
    clearTimeout(timer);
    var elapsed = performance.now() - progStart;
    remaining = Math.max(0, progDur - elapsed);
    pb.style.transition = 'none';
    pb.style.width = Math.min(100, (elapsed / progDur) * 100) + '%';
  } else {
    progStart = performance.now();
    pb.style.transition = 'width ' + remaining + 'ms linear';
    pb.style.width = '100%';
    timer = setTimeout(advance, remaining);
  }
};

document.getElementById('bprev').onclick = function() {
  clearTimeout(timer);
  if (cur > 0) { cur--; showScene(cur); }
};
document.getElementById('bnext').onclick = function() {
  clearTimeout(timer);
  if (cur < SCENES.length - 1) { cur++; showScene(cur); }
};

document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight') document.getElementById('bnext').click();
  if (e.key === 'ArrowLeft')  document.getElementById('bprev').click();
  if (e.key === ' ') { e.preventDefault(); document.getElementById('bplay').click(); }
});

var tx = 0;
document.addEventListener('touchstart', function(e) { tx = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', function(e) {
  var d = tx - e.changedTouches[0].clientX;
  if (Math.abs(d) > 50) d > 0
    ? document.getElementById('bnext').click()
    : document.getElementById('bprev').click();
}, { passive: true });

/* ─────────────────────────────────────────────────────────────
   PARTICLES  — soft gray dust on white bg
───────────────────────────────────────────────────────────── */
var canvas = document.createElement('canvas');
canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:0';
document.body.insertBefore(canvas, document.getElementById('glow'));
var ctx = canvas.getContext('2d');

function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
resize();
window.addEventListener('resize', resize);

var pts = [];
for (var i = 0; i < 22; i++) {
  pts.push({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * .8 + .3,
    vx: (Math.random() - .5) * .1,
    vy: -(Math.random() * .14 + .03),
    a: Math.random() * .12 + .03,
    burst: false, life: 1,
  });
}

function burst(bx, by) {
  for (var i = 0; i < 30; i++) {
    var angle = (Math.PI * 2 * i) / 30;
    var speed = 1.5 + Math.random() * 2.5;
    pts.push({
      x: bx, y: by,
      r: Math.random() * 1 + .3,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1,
      a: Math.random() * .3 + .15,
      burst: true, life: 1,
    });
  }
}

(function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (var i = pts.length - 1; i >= 0; i--) {
    var p = pts[i];
    var alpha = p.a;
    if (p.burst) {
      p.life -= 0.012;
      alpha = p.a * Math.max(0, p.life);
      if (p.life < 0) { pts.splice(i, 1); continue; }
      p.vy += 0.05;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,' + alpha + ')';
    ctx.fill();
    p.x += p.vx; p.y += p.vy;
    if (!p.burst) {
      if (p.y < -4) { p.y = canvas.height + 4; p.x = Math.random() * canvas.width; }
      if (p.x < -4) p.x = canvas.width + 4;
      if (p.x > canvas.width + 4) p.x = -4;
    }
  }
  requestAnimationFrame(loop);
})();

/* ─────────────────────────────────────────────────────────────
   DECORATIONS
───────────────────────────────────────────────────────────── */
function spawnHearts(count) {
  var syms = ['♡', '♥', '❤'];
  for (var i = 0; i < count; i++) {
    (function(i) {
      setTimeout(function() {
        var el = document.createElement('div');
        el.className = 'heart';
        el.textContent = syms[Math.floor(Math.random() * syms.length)];
        el.style.left = (Math.random() * 70 + 15) + '%';
        el.style.bottom = '-20px';
        el.style.fontSize = (Math.random() * .8 + .9) + 'rem';
        el.style.animationDuration = (Math.random() * 1.5 + 3.5) + 's';
        document.body.appendChild(el);
        setTimeout(function() { el.remove(); }, 5000);
      }, i * 250);
    })(i);
  }
}

function spawnStars(count) {
  var syms = ['✧', '✦', '·', '*'];
  for (var i = 0; i < count; i++) {
    (function(i) {
      setTimeout(function() {
        var el = document.createElement('div');
        el.className = 'float-star';
        el.textContent = syms[Math.floor(Math.random() * syms.length)];
        el.style.left = (Math.random() * 80 + 10) + '%';
        el.style.top  = (Math.random() * 50 + 25) + '%';
        el.style.fontSize = (Math.random() * .5 + .7) + 'rem';
        document.body.appendChild(el);
        setTimeout(function() { el.remove(); }, 3500);
      }, i * 180);
    })(i);
  }
}

function spawnConfetti(count) {
  var grays = ['#888','#999','#AAA','#777','#8A8A8A','#9A9A9A'];
  for (var i = 0; i < count; i++) {
    (function(i) {
      setTimeout(function() {
        var el = document.createElement('div');
        el.className = 'confetti';
        el.style.left = (Math.random() * 80 + 10) + '%';
        el.style.top = '-6px';
        el.style.background = grays[Math.floor(Math.random() * grays.length)];
        el.style.width  = (Math.random() * 5 + 3) + 'px';
        el.style.height = (Math.random() * 5 + 3) + 'px';
        el.style.borderRadius = Math.random() > .5 ? '50%' : '1px';
        el.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
        document.body.appendChild(el);
        setTimeout(function() { el.remove(); }, 4000);
      }, i * 70);
    })(i);
  }
}

function addTwinCircles() {
  var el = document.createElement('div');
  el.className = 'twin-circles';
  el.style.top  = (innerHeight * .28) + 'px';
  el.style.right = '8%';
  el.innerHTML = '<div class="circle-1"></div><div class="circle-2"></div>';
  document.body.appendChild(el);
  var el2 = document.createElement('div');
  el2.className = 'twin-circles';
  el2.style.bottom = (innerHeight * .22) + 'px';
  el2.style.left = '8%';
  el2.style.animationDirection = 'reverse';
  el2.innerHTML = '<div class="circle-1"></div><div class="circle-2"></div>';
  document.body.appendChild(el2);
  setTimeout(function() { el.remove(); el2.remove(); }, 6000);
}

function addSwirl() {
  var positions = [
    { top: '18%', left: '6%'  },
    { bottom: '18%', right: '6%' },
  ];
  var pos = positions[Math.floor(Math.random() * positions.length)];
  var el = document.createElement('div');
  el.className = 'swirl';
  Object.keys(pos).forEach(function(k) { el.style[k] = pos[k]; });
  el.innerHTML = '<svg viewBox="0 0 120 80"><path class="swirl-path" d="M8 60 Q20 15 50 35 Q80 55 112 18" stroke-dasharray="280" stroke-dashoffset="280"/></svg>';
  document.body.appendChild(el);
  setTimeout(function() { el.remove(); }, 4500);
}

/* ─────────────────────────────────────────────────────────────
   BACKGROUND MUSIC
   Drop your song as music/song.mp3
───────────────────────────────────────────────────────────── */
var musicBtn = document.getElementById('bmusic');
var musicHint = document.getElementById('music-hint');
var vizCanvas = document.getElementById('visualizer');
var vizCtx = vizCanvas.getContext('2d');
var musicStarted = false;
var audioCtx = null, analyser = null, dataArray = null, source = null;
var vizRunning = false;
var audio = document.getElementById('bgmusic');
var MUSIC_START_AT = 60;
audio.volume = 0.6;
audio.loop = true;

function setupAudioContext() {
  if (audioCtx || !(window.AudioContext || window.webkitAudioContext)) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.8;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
    source = audioCtx.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(audioCtx.destination);
  } catch(e) {
    audioCtx = null;
  }
}

function resumeAudioContext() {
  if (!audioCtx || audioCtx.state !== 'suspended') return Promise.resolve();
  return audioCtx.resume().catch(function() {
    return Promise.resolve();
  });
}

function startVisualizer() {
  if (vizRunning || !analyser) return;
  vizRunning = true;
  vizCanvas.classList.add('active');
  drawViz();
}

function stopVisualizer() {
  vizRunning = false;
  vizCanvas.classList.remove('active');
  vizCtx.clearRect(0, 0, vizCanvas.width, vizCanvas.height);
}

function drawViz() {
  if (!vizRunning) return;
  requestAnimationFrame(drawViz);
  analyser.getByteFrequencyData(dataArray);
  vizCtx.clearRect(0, 0, vizCanvas.width, vizCanvas.height);

  var bars = 8;
  var barW = Math.floor(vizCanvas.width / bars) - 1;
  var step = Math.max(1, Math.floor(dataArray.length / bars));

  for (var i = 0; i < bars; i++) {
    var val = dataArray[i * step] / 255;
    var h = Math.max(2, val * vizCanvas.height);
    var y = vizCanvas.height - h;
    var gray = Math.round(80 + val * 80);
    vizCtx.fillStyle = 'rgb(' + gray + ',' + gray + ',' + gray + ')';
    vizCtx.fillRect(i * (barW + 1), y, barW, h);
  }
}

function startAudioPlayback() {
  audio.play().then(function() {
    musicStarted = true;
    musicBtn.classList.add('playing');
    musicBtn.textContent = '♪ on';
    musicHint.classList.add('hidden');
    setupAudioContext();
    resumeAudioContext().then(function() {
      startVisualizer();
    });
  }).catch(function(err) {
    console.log('Audio play blocked:', err);
  });
}

function playMusic() {
  var targetTime = 0;

  if (audio.readyState >= 1) {
    if (!musicStarted) {
      targetTime = Math.min(MUSIC_START_AT, Math.max(0, (audio.duration || MUSIC_START_AT) - 0.25));
      try {
        audio.currentTime = targetTime;
      } catch (e) {}
    }
    startAudioPlayback();
    return;
  }

  var onReady = function() {
    targetTime = Math.min(MUSIC_START_AT, Math.max(0, (audio.duration || MUSIC_START_AT) - 0.25));
    try {
      audio.currentTime = targetTime;
    } catch (e) {}
    startAudioPlayback();
  };

  audio.addEventListener('loadedmetadata', onReady, { once: true });
  audio.load();
}

function pauseMusic() {
  audio.pause();
  stopVisualizer();
  musicBtn.classList.remove('playing');
  musicBtn.textContent = '♪ off';
}

audio.addEventListener('play', function() {
  musicStarted = true;
  musicBtn.classList.add('playing');
  musicBtn.textContent = '♪ on';
  musicHint.classList.add('hidden');
});

audio.addEventListener('pause', function() {
  if (!audio.ended) {
    stopVisualizer();
    musicBtn.classList.remove('playing');
    musicBtn.textContent = '♪ off';
  }
});

// Play on first user interaction (browsers require gesture)
function onFirstInteraction() {
  playMusic();
  document.removeEventListener('click', onFirstInteraction);
  document.removeEventListener('touchstart', onFirstInteraction);
  document.removeEventListener('keydown', onFirstInteraction);
}
document.addEventListener('click', onFirstInteraction);
document.addEventListener('touchstart', onFirstInteraction, { passive: true });
document.addEventListener('keydown', onFirstInteraction);

// Toggle button
musicBtn.onclick = function(e) {
  e.stopPropagation();
  if (!musicStarted) {
    playMusic();
    return;
  }
  if (audio.paused) {
    playMusic();
  } else {
    pauseMusic();
  }
};

// boot
showScene(0);
