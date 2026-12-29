// Comment section for blog posts. Talks to comments/worker.js.
(function () {
  "use strict";
  var root = document.getElementById("comments");
  if (!root) return;
  var api = root.dataset.api.replace(/\/+$/, ""), post = root.dataset.post;
  var list = root.querySelector(".c-list"), note = root.querySelector(".c-status"), main = root.querySelector("form");

  function load(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function save(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} }
  var voter = load("c-voter");
  if (!voter) {
    voter = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    save("c-voter", voter);
  }
  var key = load("c-owner"), isOwner = false;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text; // text only, so comments can never add HTML
    return e;
  }
  function maths(node) {
    renderMathInElement(node, {
      delimiters: [
        { left: "$$", right: "$$", display: true }, { left: "\\[", right: "\\]", display: true },
        { left: "$", right: "$", display: false }, { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false, trust: false, maxSize: 10, maxExpand: 200
    });
  }
  function call(path, method, data) {
    var h = {};
    if (key) h.Authorization = "Bearer " + key;
    if (data) h["Content-Type"] = "application/json";
    return fetch(api + path, { method: method || "GET", headers: h, body: data ? JSON.stringify(data) : undefined })
      .then(function (r) {
        return r.json().then(function (j) {
          if (!r.ok) { var e = new Error(j.error || "Something went wrong."); e.status = r.status; throw e; }
          return j;
        });
      }, function () { throw new Error("Could not reach the comment service. Please try again."); });
  }

  function wire(form, parent, done) {
    var name = form.elements.name, body = form.elements.body, prev = form.querySelector(".c-preview"),
      msg = form.querySelector(".c-msg"), btn = form.querySelector("button[type=submit]"), t;
    name.value = load("c-name");
    body.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var show = /\$|\\\(|\\\[/.test(body.value);
        prev.hidden = !show;
        if (show) { prev.textContent = body.value; maths(prev); }
      }, 200);
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      if (!name.value.trim()) { msg.textContent = "Please add your name or a nickname."; name.focus(); return; }
      if (!body.value.trim()) { msg.textContent = "Please write a comment first."; body.focus(); return; }
      btn.disabled = true;
      call("/comments", "POST", { post: post, parent: parent, name: name.value, body: body.value, website: form.elements.website.value })
        .then(function () {
          save("c-name", name.value.trim());
          clearTimeout(t); body.value = ""; prev.hidden = true;
          if (done) done();
          return refresh();
        })
        .catch(function (err) { msg.textContent = err.message; })
        .then(function () { btn.disabled = false; });
    });
  }

  function replyForm(c, box, button) {
    var open = box.querySelector("form");
    if (open) { open.remove(); button.setAttribute("aria-expanded", "false"); return; }
    var f = main.cloneNode(true);
    f.reset();
    f.querySelector(".c-preview").hidden = true;
    f.querySelector(".c-msg").textContent = "";
    f.querySelector("button[type=submit]").textContent = "Reply";
    f.elements.body.setAttribute("aria-label", "Your reply to " + c.name);
    wire(f, c.id);
    box.appendChild(f);
    button.setAttribute("aria-expanded", "true");
    f.elements[load("c-name") ? "body" : "name"].focus();
  }

  function voteButtons(c, err) {
    var wrap = el("span", "c-votes");
    function paint(focus) {
      wrap.replaceChildren.apply(wrap, [1, -1].map(function (v) {
        var on = c.mine === v, n = v === 1 ? c.up : c.down;
        var b = el("button", "c-vote" + (on ? " on" : ""), (v === 1 ? "\u25B2 " : "\u25BC ") + n);
        b.type = "button";
        b.setAttribute("aria-pressed", on);
        b.setAttribute("aria-label", (v === 1 ? "Upvote" : "Downvote") + ", " + n + " so far");
        b.addEventListener("click", function () {
          var next = on ? 0 : v;
          b.disabled = true; err.textContent = "";
          call("/vote", "POST", { comment: c.id, voter: voter, v: next }).then(function () {
            c.up += (next === 1) - (c.mine === 1);
            c.down += (next === -1) - (c.mine === -1);
            c.mine = next;
            paint(v);
          }).catch(function (e) { b.disabled = false; err.textContent = e.message; });
        });
        if (focus === v) setTimeout(function () { b.focus(); });
        return b;
      }));
    }
    paint();
    return wrap;
  }

  function draw(c, kids, depth) {
    var item = el("div", "c-item" + (depth ? " c-child" : "") + (depth > 3 ? " c-deep" : ""));
    if (c.deleted) item.appendChild(el("p", "c-gone", "Comment removed"));
    else {
      var head = el("div", "c-head");
      head.appendChild(el("span", "c-name", c.name));
      if (c.owner) head.appendChild(el("span", "c-author", "Author"));
      head.appendChild(el("span", "c-date", new Date(c.created).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })));
      item.appendChild(head);
      var text = el("div", "c-body", c.body);
      item.appendChild(text);
      maths(text);
      var bar = el("div", "c-bar"), err = el("span", "c-msg"), box = el("div");
      err.setAttribute("role", "status");
      bar.appendChild(voteButtons(c, err));
      var r = el("button", "c-link", "Reply");
      r.type = "button"; r.setAttribute("aria-expanded", "false");
      r.addEventListener("click", function () { replyForm(c, box, r); });
      bar.appendChild(r);
      if (isOwner) {
        var d = el("button", "c-link", "Delete");
        d.type = "button";
        d.addEventListener("click", function () {
          if (confirm("Delete this comment by " + c.name + "? This cannot be undone.")) {
            call("/comments/" + c.id, "DELETE").then(refresh).catch(function (e) { err.textContent = e.message; });
          }
        });
        bar.appendChild(d);
      }
      bar.appendChild(err);
      item.appendChild(bar);
      item.appendChild(box);
    }
    (kids[c.id] || []).forEach(function (k) { item.appendChild(draw(k, kids, depth + 1)); });
    return item;
  }

  function refresh() {
    return call("/comments?post=" + encodeURIComponent(post) + "&voter=" + voter).then(function (d) {
      isOwner = d.owner;
      var kids = {}, top = [];
      d.comments.forEach(function (c) { c.parent ? (kids[c.parent] = kids[c.parent] || []).push(c) : top.push(c); });
      function alive(c) { return !c.deleted || (kids[c.id] || []).some(alive); }
      Object.keys(kids).forEach(function (k) { kids[k] = kids[k].filter(alive); });
      top = top.filter(alive).sort(function (a, b) { return (b.up - b.down) - (a.up - a.down) || b.id - a.id; });
      list.replaceChildren.apply(list, top.map(function (c) { return draw(c, kids, 0); }));
      var n = d.comments.filter(function (c) { return !c.deleted; }).length;
      note.textContent = n ? n + (n === 1 ? " comment" : " comments") : "No comments yet. Be the first!";
      var jump = document.querySelector(".c-jump a");
      if (jump) jump.firstChild.textContent = (n ? n + (n === 1 ? " comment" : " comments") + ". Join the discussion" : "Be the first to comment") + " ";
      ownerBar();
    }).catch(function (e) {
      if (e.status === 401 && key) { key = ""; save("c-owner", ""); ownerBar(); note.textContent = e.message; return; }
      note.textContent = e.message;
    });
  }

  // Author mode: open a post with #owner at the end of its address.
  function ownerBar() {
    var bar = root.querySelector(".c-owner");
    bar.replaceChildren();
    if (isOwner) {
      bar.appendChild(document.createTextNode("Author mode is on. "));
      var out = el("button", "c-link", "Turn off");
      out.type = "button";
      out.addEventListener("click", function () { key = ""; save("c-owner", ""); isOwner = false; refresh(); });
      bar.appendChild(out);
    } else if (location.hash === "#owner") {
      var f = el("form"), i = el("input"), b = el("button", "c-submit", "Turn on author mode");
      i.type = "password"; i.placeholder = "Owner key"; i.setAttribute("aria-label", "Owner key"); i.autocomplete = "current-password";
      f.appendChild(i); f.appendChild(b);
      f.addEventListener("submit", function (e) { e.preventDefault(); key = i.value.trim(); save("c-owner", key); refresh(); });
      bar.appendChild(f);
    }
  }
  window.addEventListener("hashchange", ownerBar);

  wire(main, null);
  refresh();
})();
