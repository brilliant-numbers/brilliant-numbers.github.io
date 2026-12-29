// Comment service for brilliant-numbers.github.io.
// Runs as a Cloudflare Worker. Needs a D1 database bound as DB
// and a secret called OWNER_KEY. Setup steps: SETUP.md in this folder.

const SITE = "https://brilliant-numbers.github.io";
const MAX_NAME = 40;
const MAX_BODY = 4000;
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_WINDOW = 5;         // comments per visitor per window
const MAX_VOTERS_PER_IP = 10;     // votes on one comment from one network

let ready = false;

async function setup(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT, post TEXT NOT NULL, parent INTEGER,
      name TEXT NOT NULL, body TEXT NOT NULL, created INTEGER NOT NULL,
      owner INTEGER NOT NULL DEFAULT 0, deleted INTEGER NOT NULL DEFAULT 0, ip TEXT NOT NULL)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS comments_post ON comments (post)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS comments_ip ON comments (ip, created)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS votes (
      comment INTEGER NOT NULL, voter TEXT NOT NULL, v INTEGER NOT NULL, ip TEXT NOT NULL,
      PRIMARY KEY (comment, voter))`),
  ]);
  ready = true;
}

async function hash(text) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const isPost = (s) => typeof s === "string" && /^[a-z0-9-]{1,100}$/.test(s);
const isVoter = (s) => typeof s === "string" && /^[a-z0-9-]{16,64}$/.test(s);
const tidy = (s) => (typeof s === "string" ? s.normalize("NFKC").replace(/[\u0000-\u0008\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, "").trim() : "");

class Problem extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export default {
  async fetch(request, env) {
    const site = env.SITE || SITE;
    const headers = {
      "Access-Control-Allow-Origin": site,
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Vary": "Origin",
      "Cache-Control": "no-store",
    };
    const reply = (data, status = 200) => Response.json(data, { status, headers });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    try {
      if (!env.DB || !env.OWNER_KEY) throw new Problem(500, "Setup is not finished: DB or OWNER_KEY is missing.");
      return reply(await handle(request, env, site));
    } catch (e) {
      if (e instanceof Problem) return reply({ error: e.message }, e.status);
      console.error(e);
      return reply({ error: "Something went wrong. Please try again." }, 500);
    }
  },
};

async function handle(request, env, site) {
  const url = new URL(request.url);
  const db = env.DB;
  if (request.method !== "GET" && request.headers.get("Origin") !== site) throw new Problem(403, "Wrong site.");
  await setup(db);

  const auth = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
  const owner = auth !== "" && (await hash(auth)) === (await hash(env.OWNER_KEY));
  if (auth && !owner) throw new Problem(401, "That owner key is not right.");
  const ip = (await hash(env.OWNER_KEY + "|" + (request.headers.get("CF-Connecting-IP") || "none"))).slice(0, 24);

  if (request.method === "GET" && url.pathname === "/comments") {
    const post = url.searchParams.get("post");
    const voter = url.searchParams.get("voter") || "";
    if (!isPost(post)) throw new Problem(400, "Unknown post.");
    const { results } = await db.prepare(`
      SELECT c.id, c.parent, c.name, c.body, c.created, c.owner, c.deleted,
        COALESCE(SUM(v.v = 1), 0) AS up, COALESCE(SUM(v.v = -1), 0) AS down,
        COALESCE(MAX(CASE WHEN v.voter = ?2 THEN v.v END), 0) AS mine
      FROM comments c LEFT JOIN votes v ON v.comment = c.id
      WHERE c.post = ?1 GROUP BY c.id ORDER BY c.id`).bind(post, voter).all();
    return {
      owner,
      comments: results.map((c) => (c.deleted ? { ...c, name: "", body: "" } : c)),
    };
  }

  if (request.method === "POST" && url.pathname === "/comments") {
    const d = await request.json().catch(() => ({}));
    if (d.website) return { ok: true }; // hidden field that only bots fill in
    const name = tidy(d.name).replace(/\s+/g, " ");
    const body = tidy(d.body);
    if (!isPost(d.post)) throw new Problem(400, "Unknown post.");
    if (!name) throw new Problem(400, "Please add your name or a nickname.");
    if (name.length > MAX_NAME) throw new Problem(400, `Names can be up to ${MAX_NAME} characters.`);
    if (!body) throw new Problem(400, "Please write a comment first.");
    if (body.length > MAX_BODY) throw new Problem(400, `Comments can be up to ${MAX_BODY} characters.`);
    if (!owner && /mofi/.test(name.toLowerCase().replace(/[^a-z]/g, ""))) {
      throw new Problem(400, "That name is reserved for the author. Please pick another.");
    }
    let parent = null;
    if (d.parent != null) {
      const p = await db.prepare("SELECT id FROM comments WHERE id = ? AND post = ? AND deleted = 0").bind(Number(d.parent) || 0, d.post).first();
      if (!p) throw new Problem(404, "The comment you are replying to is gone.");
      parent = p.id;
    }
    if (!owner) {
      const n = await db.prepare("SELECT COUNT(*) AS n FROM comments WHERE ip = ? AND created > ?").bind(ip, Date.now() - WINDOW_MS).first("n");
      if (n >= MAX_PER_WINDOW) throw new Problem(429, "That is a lot of comments at once. Please wait a few minutes.");
    }
    const r = await db.prepare("INSERT INTO comments (post, parent, name, body, created, owner, ip) VALUES (?,?,?,?,?,?,?)")
      .bind(d.post, parent, name, body, Date.now(), owner ? 1 : 0, ip).run();
    return { ok: true, id: r.meta.last_row_id };
  }

  if (request.method === "POST" && url.pathname === "/vote") {
    const d = await request.json().catch(() => ({}));
    if (!isVoter(d.voter) || ![-1, 0, 1].includes(d.v)) throw new Problem(400, "That vote did not work.");
    const id = Number(d.comment) || 0;
    const c = await db.prepare("SELECT id FROM comments WHERE id = ? AND deleted = 0").bind(id).first();
    if (!c) throw new Problem(404, "That comment is gone.");
    if (d.v === 0) {
      await db.prepare("DELETE FROM votes WHERE comment = ? AND voter = ?").bind(id, d.voter).run();
    } else {
      const n = await db.prepare("SELECT COUNT(*) AS n FROM votes WHERE comment = ? AND ip = ? AND voter <> ?").bind(id, ip, d.voter).first("n");
      if (n >= MAX_VOTERS_PER_IP) throw new Problem(429, "Too many votes from this network.");
      await db.prepare("INSERT INTO votes (comment, voter, v, ip) VALUES (?1,?2,?3,?4) ON CONFLICT (comment, voter) DO UPDATE SET v = ?3")
        .bind(id, d.voter, d.v, ip).run();
    }
    return { ok: true };
  }

  const del = url.pathname.match(/^\/comments\/(\d+)$/);
  if (request.method === "DELETE" && del) {
    if (!owner) throw new Problem(401, "Only the author can delete comments.");
    const id = Number(del[1]);
    await db.batch([
      db.prepare("UPDATE comments SET deleted = 1, name = '', body = '' WHERE id = ?").bind(id),
      db.prepare("DELETE FROM votes WHERE comment = ?").bind(id),
    ]);
    return { ok: true };
  }

  throw new Problem(404, "Nothing here.");
}
