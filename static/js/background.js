// Faint formulas that drift up the empty sides of the page.
// The formulas themselves are listed in layouts/_partials/maths-formulas.html.
(function () {
  "use strict";
  var GAP = 74;         // empty space between one formula and the next, in pixels
  var SPEED = 12;       // pixels a second
  var STRENGTH = 1;     // how dark they are
  var MIN_SIDE = 150;   // no formulas if the empty side is narrower than this

  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var column = document.querySelector(".wrapper");
  var source = document.getElementById("maths-formulas");
  if (!column || !source) return;
  var formulas = Array.from(source.content.children);
  var layer = document.createElement("div");
  layer.className = "maths-bg";
  layer.setAttribute("aria-hidden", "true");
  document.body.insertBefore(layer, document.body.firstChild);

  var W = 0, H = 0, lanes = [], deck = [], last = 0, frame = 0;
  function saved() { try { return localStorage.getItem("maths-bg") === "off"; } catch (e) { return false; } }
  var paused = saved();
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // Deal formulas from a shuffled deck, so the same one does not come up twice in a row.
  function deal() {
    if (!deck.length) {
      deck = formulas.slice();
      for (var i = deck.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    }
    return deck.pop();
  }

  function fill(s, lane) {
    s.el.replaceChildren(deal().cloneNode(true));
    var size = rnd(16, 25), room = lane.to - lane.from;
    s.el.style.fontSize = size + "px";
    var w = s.el.offsetWidth;
    if (w > room) { size = size * room / w; s.el.style.fontSize = size + "px"; w = s.el.offsetWidth; }
    s.h = s.el.offsetHeight;
    s.x = lane.from + rnd(0, Math.max(0, room - w));
    s.turn = rnd(-5, 5);
    s.alpha = rnd(0.2, 0.38) * STRENGTH;
    s.phase = rnd(0, 6.28);
    s.el.style.color = Math.random() < 0.4 ? "#a00" : "#333";
  }

  function build() {
    layer.replaceChildren();
    lanes = [];
    var r = column.getBoundingClientRect();
    if (r.left < MIN_SIDE) return;
    [[18, r.left - 28, 1], [r.right + 28, W - 18, 1.25]].forEach(function (side) {
      var lane = { from: side[0], to: side[1], v: SPEED * side[2], items: [] }, y = rnd(0, 50);
      while (y < H + 260) {
        var s = { el: document.createElement("div") };
        layer.appendChild(s.el);
        fill(s, lane);
        s.y = y;
        y += s.h + GAP;
        lane.items.push(s);
      }
      lanes.push(lane);
    });
  }

  function draw(t) {
    lanes.forEach(function (lane) {
      lane.items.forEach(function (s) {
        var mid = s.y + s.h / 2, edge = Math.min(1, Math.max(0, Math.min(mid, H - mid) / 110));
        s.el.style.opacity = (s.alpha * edge).toFixed(3);
        s.el.style.transform = "translate(" + (s.x + Math.sin(t / 3000 + s.phase) * 5).toFixed(2) + "px," + s.y.toFixed(2) + "px) rotate(" + s.turn.toFixed(2) + "deg)";
      });
    });
  }

  function tick(t) {
    frame = requestAnimationFrame(tick);
    var dt = Math.min(t - last, 100) / 1000;
    last = t;
    lanes.forEach(function (lane) {
      lane.items.forEach(function (s) { s.y -= lane.v * dt; });
      var top = lane.items[0];
      if (top.y + top.h < -20) { // gone off the top: send a new formula in from below
        var low = lane.items[lane.items.length - 1];
        lane.items.push(lane.items.shift());
        fill(top, lane);
        top.y = Math.max(low.y + low.h + GAP, H + 20);
      }
    });
    draw(t);
  }
  function run() {
    cancelAnimationFrame(frame);
    if (!paused && !still.matches && !document.hidden && lanes.length) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }

  var foot = document.querySelector(".footer"), button;
  function label() {
    if (!button) return;
    button.textContent = paused ? "Play background" : "Pause background";
    button.hidden = still.matches || !lanes.length;
  }
  if (foot) {
    button = document.createElement("button");
    button.type = "button";
    button.className = "maths-toggle";
    button.addEventListener("click", function () {
      paused = !paused;
      try { localStorage.setItem("maths-bg", paused ? "off" : "on"); } catch (e) {}
      label(); run();
    });
    foot.insertBefore(button, foot.firstChild);
  }

  function start() {
    var w = document.documentElement.clientWidth, h = window.innerHeight;
    if (w !== W || h !== H) { W = w; H = h; build(); draw(0); }
    label(); run();
  }
  var wait;
  window.addEventListener("resize", function () { clearTimeout(wait); wait = setTimeout(start, 150); });
  document.addEventListener("visibilitychange", run);
  if (still.addEventListener) still.addEventListener("change", start);
  // Measure once the maths fonts are in, so formulas get their true size.
  var fonts = document.fonts && document.fonts.load ? Promise.all(["KaTeX_Main", "KaTeX_Math", "KaTeX_Size1", "KaTeX_Size2", "KaTeX_Size3", "KaTeX_Size4", "KaTeX_AMS"].map(function (f) {
    return document.fonts.load((f === "KaTeX_Math" ? "italic " : "") + "20px " + f);
  })) : Promise.resolve();
  Promise.race([fonts, new Promise(function (r) { setTimeout(r, 1500); })]).then(start, start);
})();
