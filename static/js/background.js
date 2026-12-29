// Faint maths symbols that drift up the empty sides of the page.
// On small screens they sit very lightly behind the text, and not at all behind blog posts.
(function () {
  "use strict";
  var COUNT = 1;        // how many symbols: 0.5 is fewer, 2 is more
  var SPEED = 1;        // how fast they drift
  var STRENGTH = 1;     // how dark they are
  var SYMBOLS = ["∑", "∫", "π", "∞", "√", "∂", "∇", "∈", "∀", "∃", "≡", "φ", "ε", "λ", "∅", "⊂", "∏", "ζ", "θ", "≤", "×", "∪", "ℵ", "σ", "n!", "e", "±", "→"];

  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var column = document.querySelector(".container.wrapper") || document.querySelector(".wrapper");
  if (!column) return;
  var canvas = document.createElement("canvas");
  canvas.className = "maths-bg";
  canvas.setAttribute("aria-hidden", "true");
  document.body.insertBefore(canvas, document.body.firstChild);
  var ctx = canvas.getContext("2d"), W, H, left, right, sides, items = [], last = 0, frame = 0;

  function saved() { try { return localStorage.getItem("maths-bg") === "off"; } catch (e) { return false; } }
  var paused = saved();
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function place(s, anywhere) {
    s.size = sides ? rnd(20, 58) : rnd(18, 40);
    if (sides) {
      var pad = s.size * 0.7, onLeft = Math.random() < 0.5;
      s.x = onLeft ? rnd(pad, Math.max(pad, left - pad - 10)) : rnd(Math.min(W - pad, right + pad + 10), W - pad);
    } else s.x = rnd(0, W);
    s.y = anywhere ? rnd(-20, H + 20) : H + s.size;
    s.text = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    s.red = Math.random() < 0.4;
    s.alpha = (sides ? rnd(0.14, 0.32) : rnd(0.05, 0.08)) * STRENGTH;
    s.v = rnd(7, 18) * SPEED;
    s.phase = rnd(0, 6.28); s.sway = rnd(3, 9); s.turn = rnd(-0.3, 0.3);
    return s;
  }

  function resize() {
    var r = column.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2), w = document.documentElement.clientWidth, h = window.innerHeight;
    var newLayout = w !== W || Math.abs(h - H) > 160; // ignore a phone's address bar moving
    W = w; H = h; left = r.left; right = r.right; sides = left > 90;
    canvas.width = W * d; canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    if (newLayout) {
      var hide = !sides && document.querySelector(".longform, .post-video, [data-view]:not([hidden]) .longform");
      var n = hide ? 0 : sides ? Math.min(60, 2 * left * H / 17000) : 14;
      items = [];
      for (var i = 0; i < Math.round(n * COUNT); i++) items.push(place({}, true));
    }
    draw(last);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    items.forEach(function (s) {
      var edge = Math.min(1, Math.max(0, Math.min(s.y, H - s.y) / 90));
      ctx.save();
      ctx.translate(s.x + Math.sin(t / 2600 + s.phase) * s.sway, s.y);
      ctx.rotate(s.turn + Math.sin(t / 4200 + s.phase) * 0.08);
      ctx.globalAlpha = s.alpha * edge;
      ctx.fillStyle = s.red ? "#a00" : "#333";
      ctx.font = s.size + "px KaTeX_Main, 'Cambria Math', 'Times New Roman', serif";
      ctx.fillText(s.text, 0, 0);
      ctx.restore();
    });
  }

  function tick(t) {
    frame = requestAnimationFrame(tick);
    var dt = t - last;
    if (dt < 32) return; // about 30 frames a second is plenty
    dt = Math.min(dt, 100) / 1000; last = t;
    items.forEach(function (s) { s.y -= s.v * dt; if (s.y < -s.size) place(s, false); });
    draw(t);
  }
  function run() {
    cancelAnimationFrame(frame); frame = 0;
    if (!paused && !still.matches && !document.hidden && items.length) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }

  var foot = document.querySelector(".footer");
  if (foot) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "maths-toggle";
    var label = function () { b.textContent = paused ? "Play background" : "Pause background"; b.hidden = still.matches || !items.length; };
    b.addEventListener("click", function () {
      paused = !paused;
      try { localStorage.setItem("maths-bg", paused ? "off" : "on"); } catch (e) {}
      label(); run();
    });
    foot.insertBefore(b, foot.firstChild);
  }
  function all() { resize(); if (foot) label(); run(); }
  window.addEventListener("resize", all);
  document.addEventListener("visibilitychange", run);
  if (still.addEventListener) still.addEventListener("change", all);
  if (document.fonts && document.fonts.load) document.fonts.load("30px KaTeX_Main", "∑π").then(function () { draw(last); }, function () {});
  all();
})();
