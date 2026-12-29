// Turns a long post into tabs: one per h2, plus one button per problem (h3 named A1, B2, ...).
// Without JavaScript, or in print, the whole post is shown in order.
(function () {
  "use strict";
  var useHash = !document.querySelector("[data-view]"); // the chat preview uses the hash for pages

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // Wrap each heading of the given level, with what follows it, in a panel.
  function split(box, tag) {
    var panels = [], now = null;
    Array.from(box.childNodes).forEach(function (n) {
      if (n.nodeName === tag) {
        now = el("section", "tab-panel");
        now.id = "panel-" + n.id;
        box.insertBefore(now, n);
        panels.push({ id: n.id, title: n.textContent.trim(), panel: now, head: n });
      }
      if (now) now.appendChild(n);
    });
    return panels;
  }

  function build(items, cls, label, before, nextWord) {
    var bar = el("div", cls);
    bar.setAttribute("role", "tablist");
    bar.setAttribute("aria-label", label);
    before.parentNode.insertBefore(bar, before);

    function show(i, opts) {
      items.forEach(function (t, j) {
        var on = i === j;
        t.panel.classList.toggle("tab-off", !on);
        t.tab.setAttribute("aria-selected", on);
        t.tab.tabIndex = on ? 0 : -1;
      });
      if (!opts) return;
      if (opts.focus) items[i].tab.focus({ preventScroll: true });
      if (opts.scroll && bar.getBoundingClientRect().top < 0) bar.scrollIntoView();
      if (useHash) history.replaceState(null, "", "#" + items[i].id);
    }

    items.forEach(function (t, i) {
      t.tab = el("button", "", t.title);
      t.tab.type = "button";
      t.tab.id = "tab-" + t.id;
      t.tab.setAttribute("role", "tab");
      t.tab.setAttribute("aria-controls", t.panel.id);
      t.panel.setAttribute("role", "tabpanel");
      t.panel.setAttribute("aria-labelledby", t.tab.id);
      t.tab.addEventListener("click", function () { show(i, { scroll: true }); });
      t.tab.addEventListener("keydown", function (e) {
        var n = items.length, to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        show((to + n) % n, { focus: true });
      });
      bar.appendChild(t.tab);
      if (items[i + 1]) {
        var next = el("button", "tab-next", nextWord + items[i + 1].title + " \u2192");
        next.type = "button";
        next.addEventListener("click", function () { show(i + 1, { scroll: true, focus: true }); });
        t.panel.appendChild(next);
      }
    });
    show(0);
    return show;
  }

  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var top = split(box, "H2");
    if (top.length < 2) return;
    var routes = {};
    top.forEach(function (t, i) {
      if (t.panel.querySelectorAll(":scope > h3").length) {
        var names = Array.from(t.panel.querySelectorAll(":scope > h3"), function (h) { return h.textContent.trim(); });
        if (names.length > 1 && names.every(function (n) { return /^[A-Z]\d+$/.test(n); })) t.sub = split(t.panel, "H3");
      }
      routes[t.id] = function () { showTop(i); };
    });
    var showTop = build(top, "tabs", "Sections of this post", top[0].panel, "Next: ");
    top.forEach(function (t, i) {
      if (!t.sub) return;
      t.panel.classList.add("problems");
      var showSub = build(t.sub, "subtabs", "Problems", t.sub[0].panel, "Next problem: ");
      t.sub.forEach(function (s, j) { routes[s.id] = function () { showTop(i); showSub(j); }; });
    });
    box.classList.add("tabbed");
    function go() {
      var f = useHash && routes[decodeURIComponent(location.hash.slice(1))];
      if (f) { f(); box.querySelector(".tabs").scrollIntoView(); }
    }
    window.addEventListener("hashchange", go);
    go();
  });
})();
