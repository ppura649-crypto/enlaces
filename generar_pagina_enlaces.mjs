#!/usr/bin/env node
// Genera puraprueba-enlaces/index.html a partir de cta_links.json (página 100% estática, rápida y gratis para GitHub Pages)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, "cta_links.json");
const outPath = path.join(__dirname, "index.html");
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const esc = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const cardsHtml = data.items
  .map(
    (it) => `
      <article class="card" id="kw-${esc(it.keyword)}" data-keyword="${esc(it.keyword.toLowerCase())}" data-search="${esc(
        [it.keyword, it.title, it.repo, it.summary, it.platforms].join(" ").toLowerCase()
      )}">
        <div class="card-top">
          <span class="kw-pill" style="--accent:${esc(it.accent)}">${esc(it.keyword)}</span>
          <span class="meta-badge">${esc(it.badge)}</span>
        </div>
        <h2>${esc(it.title)}</h2>
        <p class="summary">${esc(it.summary)}</p>
        <div class="repo-row">
          <code class="repo-code">${esc(it.repo)}</code>
          <span class="plat">${esc(it.platforms)}</span>
        </div>
        <div class="actions">
          <a class="btn-primary" style="--accent:${esc(it.accent)}" href="${esc(it.github_url)}" target="_blank" rel="noopener noreferrer">
            Abrir en GitHub ↗
          </a>
          <button class="btn-copy" type="button" data-copy="${esc(it.repo)}">Copiar repo</button>
        </div>
      </article>`
  )
  .join("\n");

const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>PuraPrueba · Enlaces Oficiales de Videos</title>
  <meta name="description" content="Todos los enlaces oficiales de GitHub y herramientas gratuitas mostradas en los videos de @purapruebaoficial." />
  <style>
    :root {
      --bg: #0b0d12;
      --card: #131722;
      --border: rgba(255, 255, 255, 0.1);
      --ink: #f8fafc;
      --muted: #94a3b8;
      --green: #22e39b;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      color: var(--ink);
      background-color: var(--bg);
      background-image:
        radial-gradient(circle at 50% -10%, rgba(34, 227, 155, 0.14), transparent 55%),
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 100% 100%, 44px 44px, 44px 44px;
      padding: 28px 16px 56px;
    }
    .wrap { max-width: 620px; margin: 0 auto; }
    header { text-align: center; margin-bottom: 24px; }
    .avatar {
      width: 74px; height: 74px; margin: 0 auto 12px; border-radius: 50%;
      background: linear-gradient(135deg, #22e39b, #2563eb);
      display: flex; align-items: center; justify-content: center;
      font-weight: 900; font-size: 26px; color: #06131a;
      box-shadow: 0 12px 30px rgba(34, 227, 155, 0.25);
    }
    h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
    .tagline { margin: 6px 0 0; color: var(--muted); font-size: 14.5px; }
    .search-box {
      margin: 22px 0 18px;
      position: relative;
    }
    .search-box input {
      width: 100%;
      padding: 14px 18px;
      border-radius: 14px;
      border: 1.5px solid var(--border);
      background: rgba(19, 23, 34, 0.92);
      color: var(--ink);
      font-size: 16px;
      outline: none;
    }
    .search-box input:focus { border-color: var(--green); }
    .cards { display: flex; flex-direction: column; gap: 16px; }
    .card {
      background: rgba(19, 23, 34, 0.94);
      border: 1.5px solid var(--border);
      border-radius: 20px;
      padding: 20px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
      transition: transform 0.16s ease, border-color 0.2s ease;
    }
    .card.highlight {
      border-color: #22e39b;
      box-shadow: 0 0 0 2px rgba(34, 227, 155, 0.28), 0 18px 42px rgba(0, 0, 0, 0.6);
    }
    .card-top {
      display: flex; justify-content: space-between; align-items: center;
      gap: 10px; flex-wrap: wrap; margin-bottom: 10px;
    }
    .kw-pill {
      display: inline-block;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #090d14;
      background: var(--accent, #22e39b);
    }
    .meta-badge { font-size: 12.5px; color: #cbd5e1; font-weight: 600; }
    .card h2 { margin: 0 0 8px; font-size: 19px; line-height: 1.3; }
    .summary { margin: 0 0 14px; color: var(--muted); font-size: 14.5px; line-height: 1.48; }
    .repo-row {
      display: flex; justify-content: space-between; align-items: center;
      gap: 8px; flex-wrap: wrap;
      background: rgba(9, 11, 16, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 9px 12px;
      margin-bottom: 14px;
    }
    .repo-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; color: #e2e8f0; }
    .plat { font-size: 12px; color: #94a3b8; }
    .actions { display: flex; gap: 10px; }
    .btn-primary {
      flex: 1;
      text-align: center;
      text-decoration: none;
      padding: 13px 16px;
      border-radius: 12px;
      font-weight: 800;
      font-size: 15px;
      color: #071118;
      background: var(--accent, #22e39b);
    }
    .btn-copy {
      padding: 13px 14px;
      border-radius: 12px;
      border: 1.5px solid var(--border);
      background: #1b2130;
      color: var(--ink);
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
    }
    footer {
      margin-top: 32px;
      text-align: center;
      color: var(--muted);
      font-size: 13px;
    }
    .socials { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-bottom: 10px; }
    .socials a { color: #cbd5e1; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="avatar">PP</div>
      <h1>PuraPrueba · Enlaces Oficiales</h1>
      <p class="tagline">Herramientas 100 % reales y gratuitas de los videos de ${esc(data.handle)}</p>
    </header>

    <div class="search-box">
      <input id="q" type="search" placeholder="Busca la palabra del video (ej. PANEL, NOMAD)..." autocomplete="off" />
    </div>

    <main class="cards" id="cards">
      ${cardsHtml}
    </main>

    <footer>
      <div class="socials">
        <a href="${esc(data.socials.instagram)}" target="_blank" rel="noopener">Instagram</a> ·
        <a href="${esc(data.socials.tiktok)}" target="_blank" rel="noopener">TikTok</a> ·
        <a href="${esc(data.socials.youtube)}" target="_blank" rel="noopener">YouTube</a> ·
        <a href="${esc(data.socials.facebook)}" target="_blank" rel="noopener">Facebook</a>
      </div>
      <div>Todos los enlaces apuntan a repositorios oficiales de código abierto.</div>
    </footer>
  </div>

  <script>
    const q = document.getElementById("q");
    const cards = Array.from(document.querySelectorAll(".card"));
    function filter(val) {
      const term = (val || "").trim().toLowerCase();
      cards.forEach((c) => {
        const ok = !term || c.dataset.search.includes(term);
        c.style.display = ok ? "" : "none";
      });
    }
    q.addEventListener("input", () => filter(q.value));

    // Soporte directo para ?k=PANEL o #NOMAD desde Instagram, TikTok o YouTube
    const params = new URLSearchParams(location.search);
    const targetKw = (params.get("k") || location.hash.replace(/^#/, "")).trim().toUpperCase();
    if (targetKw) {
      const el = document.getElementById("kw-" + targetKw);
      if (el) {
        el.classList.add("highlight");
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        q.value = targetKw;
        filter(targetKw);
      }
    }

    document.querySelectorAll(".btn-copy").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const txt = btn.getAttribute("data-copy");
        try {
          await navigator.clipboard.writeText(txt);
          const old = btn.textContent;
          btn.textContent = "✓ Copiado";
          setTimeout(() => (btn.textContent = old), 1600);
        } catch {}
      });
    });
  </script>
</body>
</html>
`;

fs.writeFileSync(outPath, html, "utf8");
console.log("Página generada:", outPath, `(${data.items.length} enlaces)`);
