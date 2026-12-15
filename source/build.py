"""Build the static site from content/ into ../site.

Each essay is content/<slug>.md (English) and, optionally, content/<slug>.zh.md (Chinese).
Run:  python3 build.py
"""
import re, json, pathlib, hashlib, markdown
import html as html_lib
from identity import CAT, STARS, RIGHT, UP, DOWN, BACK, BOOK, PLANET, MOOD

ROOT = pathlib.Path(__file__).parent
SITE = ROOT.parent / "site"

# Every file under assets/ is linked with ?v=<hash of its contents>. The host can then let browsers keep
# assets for a year (see vercel.json): a changed file gets a new address, so visitors never see a stale one.
# The 3D module must be built before this script runs, so its hash is the one that ships.
_hashes = {}
def ver(rel):
    """`rel` (a path under site/, such as "assets/css/site.css") with its content-hash version appended."""
    rel = rel.split("?")[0]
    if rel not in _hashes:
        _hashes[rel] = hashlib.sha256((SITE / rel).read_bytes()).hexdigest()[:10]
    return f"{rel}?v={_hashes[rel]}"

def version_stylesheet():
    """Version the fonts and images that site.css points at, so the stylesheet's own hash changes with them."""
    css_path = SITE / "assets/css/site.css"
    css = css_path.read_text(encoding="utf-8")
    fix = lambda m: f"url({m.group(1)}{ver('assets/' + m.group(2))[len('assets/'):]})"
    new = re.sub(r"url\((\.\./)((?:fonts|img)/[^)?\s\"']+)(?:\?v=[0-9a-f]+)?\)", fix, css)
    if new != css: css_path.write_text(new, encoding="utf-8")

# ---------- settings ----------
AUTHOR = "Angel Xu"
# Full address of the published site, no trailing slash, for example "https://angelxu.github.io"
# or "https://yourdomain.com". Optional: when set, pages get canonical and share addresses.
SITE_URL = "https://angelxu.ai"
# Profile links, shown in the About section and the homepage and article navigation. A link appears once its address is filled in.
LINKS = [("@angel_flowstate on X", "https://x.com/angel_flowstate"), ("LinkedIn", "")]
LEDE = ('<span>Founder &amp; CEO&nbsp;of <a href="https://s2.inc/">Spatial Superintelligence</a>.</span> '
        '<span>I write about robotics, physical&nbsp;AI, and the world at large.</span>')
ABOUT = """<p>I’m Angel. I lead <a href="https://s2.inc/">Spatial Superintelligence</a>. We’re exploring how AI can understand a space, change it in code, and test what happens next.</p>
<p>Our first product, <a href="https://robolife.s2.inc/">RoboLife</a>, helps people give a robot a task in plain language.</p>
<p>This is where I write about the questions that follow me home.</p>"""

# What an essay can be filed under: the label appears beside its date on the home page. Add a line to open a topic.
TOPICS = {
    "robotics": dict(en="Robotics and physical AI", zh="机器人与物理 AI"),
    "tech": dict(en="Technology trends", zh="科技趋势"),
    "world": dict(en="The world at large", zh="世界观察"),
}

ARTICLES = [
    dict(slug="agentic-robotics", date="2026-11-17", topic="robotics", cover="assets/img/robot.webp",
         en=dict(intro="How does a robot turn a decision into motion? I follow four paths from the model to the motors and look at where they overlap.",
                 title="How robots become agentic: four approaches",
                 dek="Layered orchestration, code as policy, constraint-mediated generation and direct control: what each does, the evidence so far, and where the lines blur."),
         zh=dict(title="How robots become agentic: four approaches", title_lang="en",
                 dek="分层编排、Code as policy、用约束和优化目标生成动作、直接控制：四种做法分别怎么工作，目前有哪些证据，彼此又有哪些交叉。")),
]

LANGS = {
    "en": dict(tag="en", name="English", dir="", locale="en_US"),
    "zh": dict(tag="zh-Hans", name="中文", dir="zh/", locale="zh_CN"),
}
MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

# every interface string, per language
STR = {
    "en": dict(skip="Skip to the essay", writing="Writing", about="About", site_nav="Site", read="{n}-minute read",
               rail="Article navigation", language="Language", contents="Contents", hide="Hide the sidebar",
               parts="Show the parts of {t}", progress="Reading progress",
               copy="Copy article link", copied="Link copied", copy_fail="Copy it from the address bar", top="Back to title &uarr;",
               thanks="Thanks for reading!", swipe="Swipe sideways to see all four."),
    "zh": dict(skip="跳到正文", writing="文章", about="关于", site_nav="站点", read="约 {n} 分钟读完",
               rail="文章导航", language="语言", contents="目录", hide="收起侧栏",
               parts="展开“{t}”的小节", progress="阅读进度",
               copy="复制文章链接", copied="链接已复制", copy_fail="请从地址栏复制链接", top="回到标题 &uarr;",
               thanks="谢谢你读到这里！", swipe="左右滑动，可看全四种做法。"),
}

def page_path(slug, lang):
    """Site-relative address of an essay, e.g. writing/<slug>/ or zh/writing/<slug>/."""
    return f"{LANGS[lang]['dir']}writing/{slug}/"

def up(path):
    """Relative prefix that leads from a page at `path` back to the site root."""
    return "../" * path.count("/")

def human_date(iso, lang):
    y, m, d = (int(x) for x in iso.split("-"))
    return f"{y}年{m}月{d}日" if lang == "zh" else f"{d} {MONTHS[m - 1]} {y}"

def read_minutes(md_text, lang):
    text = re.sub(r"<[^>]+>|\[|\]\([^)]*\)|\{#[^}]*\}", " ", md_text)
    cjk = len(re.findall(r"[一-鿿]", text))
    words = len(re.sub(r"[一-鿿　-〿＀-￯]", " ", text).split())
    return max(1, round(cjk / 400 + words / 230))          # about 400 characters or 230 words a minute

# ---------- shared page parts ----------
def head(title, desc, prefix, lang="en", kind="website", path="", alternates=None, extra="", early="", cover=None):
    L = LANGS[lang]
    more = [f'<meta property="og:locale" content="{L["locale"]}">']
    if path is None:
        more.append('<meta name="robots" content="noindex">')
    elif SITE_URL:
        image = ver(cover or "assets/img/share-illustrated.jpg")
        more.append(f'<meta property="og:image" content="{SITE_URL}/{image}">')
        more.append(f'<link rel="canonical" href="{SITE_URL}/{path}">')
        more.append(f'<meta property="og:url" content="{SITE_URL}/{path}">')
    for other, other_path in (alternates or {}).items():
        href = f"{SITE_URL}/{other_path}" if SITE_URL else prefix + other_path
        more.append(f'<link rel="alternate" hreflang="{LANGS[other]["tag"]}" href="{href}">')
    return f"""<!doctype html>
<html lang="{L['tag']}" data-world-mood="night">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="{kind}">
<meta name="twitter:card" content="summary_large_image">
{chr(10).join(more)}
<link rel="icon" href="{prefix}favicon.svg" type="image/svg+xml">
<script>
(() => {{
  const root = document.documentElement, q = new URLSearchParams(location.search);
  let chosen;
  try {{ chosen = localStorage.getItem("world-mood"); }} catch {{}}
  const mood = [q.get("time"), chosen].find(m => m === "night" || m === "day");
  if (mood) root.dataset.worldMood = mood;
}})();
</script>
{early}
<script defer src="{prefix}{ver('assets/js/sky.js')}"></script>
<link rel="preload" href="{prefix}{ver('assets/fonts/archivo-latin-standard-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{prefix}{ver('assets/css/site.css')}">{extra}
</head>"""

def lang_link(prefix, lang, slug, cls=""):
    """Link to the same essay in language `lang`."""
    L = LANGS[lang]
    return (f'<a{cls} href="{prefix}{page_path(slug, lang)}" lang="{L["tag"]}" hreflang="{L["tag"]}" data-lang-switch>{L["name"]}</a>')

def brand(prefix):
    name = f"<span>{AUTHOR}</span>" if prefix else ""
    return f'<a class="brand" href="{prefix or "#top"}" aria-label="{AUTHOR} home">{CAT}{name}</a>'

def bar(prefix, lang="en", other=None):
    S = STR[lang]
    switch = lang_link(prefix, other[0], other[1], ' class="lang"') if other else ""
    return f"""<header class="bar">
{brand(prefix)}
<nav aria-label="{S['site_nav']}">
<a href="{prefix}#writing">{S['writing']}</a><a href="{prefix}#about">{S['about']}</a>
<button class="rail-open" type="button" aria-controls="rail" aria-expanded="false">{S['contents']} <span data-progress>0%</span></button>
{switch}{MOOD}</nav>
</header>"""

def profile_links(cls="links", *, compact=False):
    x_icon = '<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>'
    items = []
    for name, url in LINKS:
        if not url:
            continue
        label = html_lib.escape(name, quote=True)
        href = html_lib.escape(url, quote=True)
        is_x = url.startswith("https://x.com/")
        if compact and is_x:
            # A quiet social shortcut in the navigation; About carries the handle.
            link = f'<a class="social-link" href="{href}" rel="me noopener" aria-label="{label}" title="{label}">{x_icon}</a>'
        else:
            text = html_lib.escape(name.removesuffix(" on X") if is_x else name)
            link = f'<a href="{href}" rel="me noopener" aria-label="{label}">{x_icon if is_x else ""}<span>{text}</span></a>'
        items.append(f'<li>{link}</li>')
    return f'<ul class="{cls}">{"".join(items)}</ul>' if items else ""

def home_nav(label):
    return f"""<nav aria-label="{label}">
      <a href="#writing">Writing</a>
      <a href="#about">About</a>
      <a href="garden/" class="garden-nav">Garden</a>
    </nav>"""

def garden_link(prefix=""):
    return (f'<a class="enter" href="{prefix}garden/" '
            f'title="Watch a robot draw constellations while a kitten looks on.">{PLANET} Visit the 3D garden</a>')

def footer(lang="en", *, essay=False):
    top = "Back to top" if lang == "en" else "回到顶部"
    return f"""<footer class="foot">
<span>© 2026 {AUTHOR}</span>
{profile_links("social", compact=True) if essay else home_nav("Footer navigation")}
<a class="back" href="#top">{top} {UP}</a>
</footer>"""

# ---------- article sidebar ----------
RAIL_HEAD = """
<script>document.documentElement.classList.add("js");try{if(localStorage.getItem("rail")==="closed")document.documentElement.classList.add("rail-closed")}catch(e){}</script>"""

def rail(prefix, lang, slug, title, toc, langs, title_lang=None):
    """Essay title, language switch, contents tree, reading progress and sharing."""
    S = STR[lang]
    esc = lambda t: html_lib.escape(html_lib.unescape(t["name"]))
    def items(tokens):
        out = []
        for t in tokens:
            kids = t.get("children") or []
            if kids:
                out.append(f'<li class="has-kids"><a href="#{t["id"]}">{esc(t)}</a>'
                           f'<button class="kids-toggle" type="button" aria-expanded="false" aria-label="{S["parts"].format(t=esc(t))}"></button>'
                           f'<ol>{items(kids)}</ol></li>')
            else:
                out.append(f'<li><a href="#{t["id"]}">{esc(t)}</a></li>')
        return "".join(out)
    switch = ""
    if len(langs) > 1:
        parts = [f'<span aria-current="true">{LANGS[l]["name"]}</span>' if l == lang else lang_link(prefix, l, slug) for l in langs]
        switch = f'\n<p class="rail-lang" aria-label="{S["language"]}">{" / ".join(parts)}</p>'
    return f"""<aside class="rail" id="rail" aria-label="{S['rail']}">
<p class="rail-title"{f' lang="{title_lang}"' if title_lang else ''}>{title}</p>{switch}
<div class="rail-head"><p class="rail-label" id="rail-contents">{S['contents']}</p><button class="rail-close" type="button" aria-label="{S['hide']}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
<nav class="rail-tree" aria-labelledby="rail-contents"><ol>{items(toc)}</ol></nav>
<div class="rail-progress"><span class="rail-meter" role="progressbar" aria-label="{S['progress']}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="fill"></span></span><span class="pct" data-progress>0%</span></div>
<ul class="rail-actions">
<li><button type="button" data-copy data-done="{S['copied']}" data-fail="{S['copy_fail']}"><span aria-live="polite">{S['copy']}</span></button></li>
<li><a href="#top">{S['top']}</a></li>
<li class="all-writing"><a href="{prefix}#writing">{S['writing']}</a></li>
</ul>
</aside>
<div class="rail-scrim" hidden></div>"""

RAIL_SCRIPT = """<script>
(() => {
  const root = document.documentElement, rail = document.getElementById("rail"), main = document.getElementById("main");
  if (!rail || !main) return;
  const wide = matchMedia("(min-width: 72rem)");
  const openBtn = document.querySelector(".rail-open"), closeBtn = rail.querySelector(".rail-close"), scrim = document.querySelector(".rail-scrim");
  const background = [...document.body.children].filter((node) => ![rail, openBtn, scrim].includes(node) && node.tagName !== "SCRIPT");
  const originalInert = new Map(background.map((node) => [node, node.inert]));
  let modalActive = false;
  const isOpen = () => (wide.matches ? !root.classList.contains("rail-closed") : root.classList.contains("rail-shown"));
  const sync = () => {
    const o = isOpen(), modal = o && !wide.matches;
    openBtn.setAttribute("aria-expanded", String(o)); rail.inert = !o; scrim.hidden = !modal;
    if (modal) { rail.setAttribute("role", "dialog"); rail.setAttribute("aria-modal", "true"); }
    else { rail.removeAttribute("role"); rail.removeAttribute("aria-modal"); }
    if (modal !== modalActive) {
      background.forEach((node) => { node.inert = modal || originalInert.get(node); });
      modalActive = modal;
    }
  };
  const setOpen = (o, focus) => {
    if (wide.matches) { root.classList.toggle("rail-closed", !o); try { localStorage.setItem("rail", o ? "open" : "closed"); } catch (e) {} }
    else root.classList.toggle("rail-shown", o);
    sync(); if (focus) (o ? closeBtn : openBtn).focus({ preventScroll: true });
  };
  openBtn.addEventListener("click", () => setOpen(true, true));
  closeBtn.addEventListener("click", () => setOpen(false, true));
  scrim.addEventListener("click", () => setOpen(false, true));
  addEventListener("keydown", (e) => {
    if (!modalActive) return;
    if (e.key === "Escape") { e.preventDefault(); setOpen(false, true); return; }
    if (e.key !== "Tab") return;
    const focusable = [...rail.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')].filter((node) => node.getClientRects().length);
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (!rail.contains(document.activeElement) || (e.shiftKey && document.activeElement === first)) {
      e.preventDefault(); (e.shiftKey ? last : first).focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });
  wide.addEventListener("change", () => {
    const active = document.activeElement;
    root.classList.remove("rail-shown"); sync();
    if (!isOpen() && rail.contains(active)) openBtn.focus({ preventScroll: true });
    else if (isOpen() && active === openBtn) closeBtn.focus({ preventScroll: true });
  });

  // contents tree: follow the reader, open the branch they are in
  const tree = rail.querySelector(".rail-tree"), links = [...tree.querySelectorAll("a")];
  const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  const fill = rail.querySelector(".fill"), meter = rail.querySelector(".rail-meter"), outs = document.querySelectorAll("[data-progress]");
  const setBranch = (li, open) => { li.classList.toggle("is-open", open); li.querySelector(".kids-toggle").setAttribute("aria-expanded", String(open)); };
  tree.querySelectorAll(".kids-toggle").forEach((b) => b.addEventListener("click", () => setBranch(b.parentElement, !b.parentElement.classList.contains("is-open"))));
  rail.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!target) return;
    if (!wide.matches) setOpen(false, false);
    target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true });
  }));
  // Reveal just the active link inside Contents, without scrolling the article.
  const reveal = () => {
    const a = links[current];
    if (!a || !a.offsetHeight) return;
    const item = a.getBoundingClientRect(), box = tree.getBoundingClientRect();
    if (item.top < box.top + 8) tree.scrollTop += item.top - box.top - 8;
    else if (item.bottom > box.bottom - 8) tree.scrollTop += item.bottom - box.bottom + 8;
  };
  let current = -2, queued = false;
  const update = () => {
    queued = false;
    const end = main.offsetTop + main.offsetHeight - innerHeight;
    const pct = Math.round(Math.max(0, Math.min(1, (scrollY - main.offsetTop + 100) / Math.max(1, end - main.offsetTop + 100))) * 100);
    root.style.setProperty("--progress", pct + "%");
    fill.style.width = pct + "%"; meter.setAttribute("aria-valuenow", pct); outs.forEach((o) => { o.textContent = pct + "%"; });
    let idx = -1; const line = Math.max(145, innerHeight * 0.3);
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top <= line) idx = i; });
    if (idx === current) return;
    current = idx;
    links.forEach((a, i) => { a.classList.toggle("is-current", i === idx); if (i === idx) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
    const a = links[idx];
    if (a) {
      const branch = a.closest("li.has-kids"); if (branch) setBranch(branch, true);
      reveal();
    }
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
  new ResizeObserver(reveal).observe(tree);
  openBtn.addEventListener("click", reveal);

  // switching language keeps the reader at the same section (headings share ids across languages)
  document.querySelectorAll("[data-lang-switch]").forEach((a) => a.addEventListener("click", () => {
    const here = links[current]; a.href = a.href.split("#")[0] + (here ? here.hash : "");
  }));

  // share
  const copy = rail.querySelector("[data-copy]"), label = copy.firstElementChild, idle = label.textContent; let timer;
  copy.addEventListener("click", async () => {
    const url = location.origin + location.pathname; let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; }
    catch (e) { const t = document.createElement("textarea"); t.value = url; t.style.cssText = "position:fixed;opacity:0"; rail.appendChild(t); t.select(); try { ok = document.execCommand("copy"); } catch (e2) {} t.remove(); copy.focus({ preventScroll: true }); }
    label.textContent = ok ? copy.dataset.done : copy.dataset.fail;
    clearTimeout(timer); timer = setTimeout(() => { label.textContent = idle; }, 2400);
  });
  sync(); update();
})();
</script>"""

# ---------- the four-approaches diagram (static SVG) ----------
DIAGRAM = {
    "en": dict(top="At run time: how decisions reach the motors",
               names=["1. Layered", "2. Code as policy", "3. Constraints", "4. Direct control"],
               outs=[["subgoals, marks"], ["a program"], ["constraints,", "value maps, costs"], None],
               mids=[("Learned skills", "VLAs, WAMs, RL"), ("Program", "+ controllers"), ("Optimizer", "solves for motion"), None],
               model="Reasoning model", motor="motor commands", chunks=["motion chunks,", "one per tool call"], robot="Robot",
               beyond="Beyond run time: agents that improve robots, on top of any approach",
               self_="Self-improvement: lasting changes to policies, rewards, code and skills",
               data="Data and world generation: tasks, labels, scenes, digital twins, benchmarks",
               label="Four run-time approaches differ in what sits between the reasoning model and the robot; self-improvement and data and world generation sit on top of any of them",
               caption="From left to right, less sits between the reasoning model and the motors, until in direct control nothing does."),
    "zh": dict(top="runtime：模型的决策如何变成电机指令",
               names=["1. 分层编排", "2. Code as policy", "3. 约束与优化目标", "4. 直接控制"],
               outs=[["子目标、标记"], ["一段程序"], ["约束、value maps、", "代价函数"], None],
               mids=[("训练得到的 skill", "VLA、WAM、RL"), ("程序", "+ 控制器"), ("优化器", "求解具体动作"), None],
               model="推理模型", motor="运动指令", chunks=["一小段动作", "每次工具调用输出一段"], robot="机器人",
               beyond="runtime 之外：agent 如何改进机器人（可用于以上任一种做法）",
               self_="自我改进：更新 policy、奖励、代码和 skill，并保留改进结果",
               data="数据和环境生成：任务、标注、场景、数字孪生、benchmark",
               label="四种方法的区别在于，推理模型的输出经过哪些环节才变成机器人动作。自我改进、数据和环境生成可以用于以上任一种方法。",
               caption="从左往右，推理模型与电机之间的中间层越来越少；直接控制省去了这些中间层。"),
}

def diagram(lang="en"):
    D = DIAGRAM[lang]
    W, cols = 160, [32, 208, 384, 560]
    ink, quiet, edge = "var(--ink)", "var(--muted)", "#8a8fa3"
    s = []
    def box(x, y, h, main=False):
        if main:
            return f'<rect x="{x}" y="{y}" width="{W}" height="{h}" rx="6" fill="var(--tint)" stroke="var(--field)" stroke-width="2"/>'
        return f'<rect x="{x}" y="{y}" width="{W}" height="{h}" rx="6" fill="var(--paper)" stroke="{edge}" stroke-width="1.25"/>'
    def arr(x, y1, y2):
        return f'<path d="M{x} {y1}V{y2}" fill="none" stroke="{edge}" stroke-width="1.25" marker-end="url(#ah)"/>'
    def t(x, y, txt, size=13, weight=400, fill=ink, anchor="start"):
        return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{txt}</text>'
    s.append('<rect x="16" y="48" width="728" height="328" rx="8" fill="none" stroke="var(--rule)" stroke-width="1.25"/>')
    s.append(t(32, 74, D["top"], 13, 700, quiet))
    for i, c in enumerate(cols):
        s.append(t(c, 102, D["names"][i], 14, 750))
        s.append(box(c, 112, 48, True)); s.append(t(c + 80, 140, D["model"], 13, 500, ink, "middle"))
        if D["mids"][i]:
            s.append(arr(c + 32, 160, 206))
            for k, line in enumerate(D["outs"][i]):
                s.append(t(c + 44, 188 if len(D["outs"][i]) == 1 else 182 + 15 * k, line, 11.5, 400, quiet))
            s.append(box(c, 208, 56)); s.append(t(c + 80, 232, D["mids"][i][0], 13, 600, ink, "middle"))
            s.append(t(c + 80, 250, D["mids"][i][1], 11.5, 400, quiet, "middle"))
            s.append(arr(c + 32, 264, 310)); s.append(t(c + 44, 292, D["motor"], 11.5, 400, quiet))
        else:
            s.append(arr(c + 32, 160, 310))
            s.append(t(c + 44, 232, D["chunks"][0], 11.5, 400, quiet)); s.append(t(c + 44, 248, D["chunks"][1], 11.5, 400, quiet))
        s.append(box(c, 312, 48)); s.append(t(c + 80, 340, D["robot"], 13, 500, ink, "middle"))
    s.append('<rect x="16" y="392" width="728" height="96" rx="8" fill="var(--tint)" stroke="#c79f43" stroke-width="1.25"/>')
    s.append(t(32, 418, D["beyond"], 13, 700))
    s.append(t(32, 446, D["self_"]))
    s.append(t(32, 470, D["data"]))
    fonts = "Archivo, 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', Helvetica, Arial, sans-serif"
    svg = (f'<svg viewBox="0 0 760 504" aria-hidden="true" font-family="{fonts}">'
           f'<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{edge}"/></marker></defs>'
           + "".join(s) + "</svg>")
    return (f'<figure class="diagram"><div class="scroll" tabindex="0" role="group" aria-label="{D["label"]}">{svg}</div>'
            f'<figcaption>{D["caption"]} <span class="swipe">{STR[lang]["swipe"]}</span></figcaption></figure>')

# ---------- essays ----------
def label_cells(m):
    """Give each body cell a data-label with its column heading (used by the stacked table layout on phones)."""
    head, body = m.group(0).split("</thead>", 1)
    names = [html_lib.escape(html_lib.unescape(re.sub(r"<[^>]+>", "", h)).strip(), quote=True) for h in re.findall(r"<th[^>]*>(.*?)</th>", head, flags=re.S)]
    def row(r):
        it = iter(names)
        return re.sub(r"<td([^>]*)>", lambda c: f'<td{c.group(1)} data-label="{next(it, "")}">', r.group(0))
    return head + "</thead>" + re.sub(r"<tr>.*?</tr>", row, body, flags=re.S)

def source(slug, lang):
    return ROOT / "content" / (f"{slug}.md" if lang == "en" else f"{slug}.{lang}.md")

def build_article(a, lang, langs):
    slug, meta, S = a["slug"], a[lang], STR[lang]
    md_text = source(slug, lang).read_text(encoding="utf-8")
    minutes = meta["minutes"] = read_minutes(md_text, lang)
    md = markdown.Markdown(extensions=["tables", "toc", "md_in_html", "attr_list"],
                           extension_configs={"toc": {"permalink": False}})
    html = md.convert(md_text.replace("{{DIAGRAM}}", "@@DIAGRAM@@"))
    html = html.replace("<p>@@DIAGRAM@@</p>", diagram(lang))
    path = page_path(slug, lang); prefix = up(path)
    html = re.sub(r'src="/(assets/[^"?]+)"', lambda m: f'src="{prefix}{ver(m.group(1))}"', html)
    html = re.sub(r"<table>.*?</table>", label_cells, html, flags=re.S)
    html = html.replace("<table>", '<div class="table-wrap"><table>').replace("</table>", "</table></div>")
    html = re.sub(r"<p><strong>([^<]*[^<.。])</strong></p>", r'<p class="label">\1</p>', html)      # a bold line on its own (not a sentence) is a small heading
    html = re.sub(r'<h2 id="(\d-[^"]*)">', r'<h2 class="approach" id="\1">', html)
    html = re.sub(r'<a href="(https?://[^"]+)"', r'<a href="\1" rel="noopener"', html)
    title, dek = meta["title"], meta["dek"]
    others = [l for l in langs if l != lang]
    alternates = {l: page_path(slug, l) for l in langs} if others else None
    picture = (f'<img class="frontispiece" src="{prefix}{ver(a["cover"])}" width="1280" height="853" alt="">' if "cover" in a else "")
    page = f"""{head(f'{title} | {AUTHOR}', dek, prefix, lang, 'article', path, alternates, RAIL_HEAD, cover=a.get("cover"))}
<body class="has-rail">
<a class="skip" href="#main">{S['skip']}</a>
{rail(prefix, lang, slug, title, md.toc_tokens, langs, meta.get('title_lang'))}
{bar(prefix, lang, other=(others[0], slug) if others else None)}
<div class="on-field">
<div class="masthead"><div class="inner">
<p class="caption">{TOPICS.get(a.get('topic'), dict()).get(lang, '')}</p>
<h1 id="top" tabindex="-1"{f' lang="{meta["title_lang"]}"' if meta.get('title_lang') else ''}>{title}</h1>
<p class="dek">{dek}</p>
<p class="meta"><span>{AUTHOR}</span><span><time datetime="{a['date']}">{human_date(a['date'], lang)}</time></span><span>{S['read'].format(n=minutes)}</span></p>
</div>{picture}</div>
</div>
<main id="main" class="prose" tabindex="-1">
{html}
<div class="signoff">
  <div>
    <p>{S['thanks']}</p>
    <a class="return-writing" href="{prefix}#writing">{BACK} {S['writing']}</a>
  </div>
  <img src="{prefix}{ver('assets/img/sleep.webp')}" width="800" height="400" alt="" loading="lazy">
</div>
</main>
{footer(lang, essay=True)}
{RAIL_SCRIPT}
</body>
</html>
"""
    out = SITE / path / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")

# ---------- the front page ----------
def entry(a):
    first = a["langs"][0]
    en = first == "en"
    meta = a[first]
    url = page_path(a["slug"], first)
    topic = TOPICS.get(a.get("topic"), {}).get(first, "")
    art = ""
    if "cover" in a:
        art = f'<a class="cover" href="{url}" tabindex="-1" aria-hidden="true"><img loading="lazy" src="{ver(a["cover"])}" width="1280" height="853" alt=""></a>'
    alternate = (f'<a class="edition" href="{page_path(a["slug"], "zh")}" lang="zh-Hans" hreflang="zh-Hans">中文版 {RIGHT}</a>'
                 if len(a["langs"]) > 1 else "")
    return f"""<article class="entry{' illustrated' if art else ''}" lang="{LANGS[first]['tag']}">
{art}
<div class="details">
<p class="caption">{topic}</p>
<h3><a href="{url}">{meta['title']}</a></h3>
<p class="date"><time datetime="{a['date']}">{human_date(a['date'], first)}</time> <span>·</span> {STR[first]['read'].format(n=meta['minutes'])}</p>
<p class="abstract">{meta.get("intro", meta["dek"])}</p>
<div class="read"><a href="{url}">{'Read essay' if en else '阅读全文'} {RIGHT}</a>{alternate}</div>
</div>
</article>"""

def build_home(articles):
    articles = sorted((a for a in articles if a["langs"]), key=lambda a: a["date"], reverse=True)
    entries = "\n".join(entry(a) for a in articles)
    count = "1 essay" if len(articles) == 1 else f"{len(articles)} essays"
    latest = articles[0]
    url = page_path(latest["slug"], latest["langs"][0])
    page = f"""{head(AUTHOR, 'Angel Xu, founder and CEO of Spatial Superintelligence. Essays on robotics, physical AI, and the world at large.', '')}
<body class="home-page">
<a class="skip" href="#main">Skip to the writing</a>
<section id="top" class="sky" aria-labelledby="name">
  <div class="painting" aria-hidden="true"></div>
  <header class="nav">
    {brand("")}
    {home_nav("Main navigation")}
    <div class="utilities">{profile_links("social", compact=True)}{MOOD}</div>
  </header>
  <div class="greeting">
    <h1 id="name">Angel <span>Xu</span></h1>
    <p class="lead">{LEDE}</p>
    <div class="actions">
      <a class="button" href="{url}">{BOOK} Read the latest essay</a>
      {garden_link()}
    </div>
  </div>
  <div class="port" data-poses='{json.dumps([ver("assets/img/friends-"+str(i)+".webp") for i in range(9)])}'>
    <div class="satellite" aria-hidden="true"><i></i></div>
    <div class="voyagers">
      <img class="deck" src="{ver('assets/img/orbit-deck.webp')}" width="1400" height="1400" alt="">
      <img class="friends" src="{ver('assets/img/friends-0.webp')}" alt="A fluffy ginger kitten in a gold scarf snuggles up to a duckling on a hovering platform." width="1254" height="1254" fetchpriority="high">
    </div>
    <div class="stardust" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <span class="sr-only" role="status"></span>
    <button type="button" class="pet" aria-label="Say hi to the kitten and duckling" hidden>
      <span>Say hi!<svg viewBox="0 0 70 43" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M65 4Q59 32 8 30m8-8-10 8 11 7"/></svg></span>
    </button>
  </div>
  <a class="down" href="#writing" aria-label="Scroll down to writing">{DOWN}</a>
</section>
<main id="main" tabindex="-1">
  <section id="writing" class="section">
    <div class="writing-heading"><h2>Writing{STARS}</h2><span>{count}</span></div>
    {entries}
  </section>
  <section id="about" class="section">
    <div class="bio">
      <h2>About me{STARS}</h2>
      {ABOUT}
      {profile_links()}
    </div>
    <a class="coffee" href="garden/?view=cat" aria-label="Visit the cat in the garden">
      <img src="{ver('assets/img/coffee.webp')}" width="900" height="900" loading="lazy" alt="A sleepy ginger kitten yawns over a mug and a laptop.">
      <span aria-hidden="true"><i>z</i><i>z</i><i>z</i></span>
    </a>
  </section>
</main>
{footer()}
<script defer src="{ver('assets/js/cover.js')}"></script>
</body>
</html>
"""
    (SITE / "index.html").write_text(page, encoding="utf-8")

# ---------- the garden ----------
def build_garden():
    module = "../" + ver("assets/js/world.js")
    marble = "../" + ver("assets/img/world-marble.webp")
    warm = f"""<script>
const args = new URLSearchParams(location.search);
const still = args.has("still"), manual = args.has("manual");
const simple = navigator.connection?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches;
if (still || manual || !simple) {{
  for (const [rel, href] of [["modulepreload", "{module}"], ["preload", "{marble}"]]) {{
    const link = document.createElement("link");
    link.rel = rel;
    link.href = href;
    if (rel === "preload") {{ link.as = "image"; link.fetchPriority = "low"; }}
    document.head.appendChild(link);
  }}
}}
let seen = false;
try {{ seen = sessionStorage.getItem("world-seen") === "1"; }} catch {{}}
if (!still && !["cat", "globe"].includes(args.get("view")) &&
    (manual ? args.has("intro") : !simple && !seen)) document.documentElement.dataset.worldPose = "intro";
</script>"""
    page = f"""{head('The garden | Angel Xu', 'A little world of marble, water, and starlight. Change the light or watch a robot draw the stars.', '../', path='garden/', early=warm, cover="assets/img/world-night-cat.webp")}
<body class="garden">
<main aria-label="The garden">
  <span class="sr-only">A ginger and white kitten in a gold scarf watches a robot engrave constellations onto a globe in a marble water garden.</span>
  <canvas id="world" data-module="{module}" data-marble="{marble}" aria-hidden="true"></canvas>
  <header class="garden-bar">
    <a class="leave" href="../">{BACK} <span>Back to Angel Xu</span></a>
    {MOOD}
  </header>
  <div class="view-panel">
    <p class="world-loading" role="status">Opening the 3D garden…</p>
    <div class="views" role="group" aria-label="Camera view" hidden>
      <button type="button" data-view="garden" aria-pressed="true">Garden<span>Wide view</span></button>
      <button type="button" data-view="cat" aria-pressed="false">Cat<span>Close-up</span></button>
      <button type="button" data-view="globe" aria-pressed="false">Globe<span>Star map</span></button>
    </div>
  </div>
</main>
<noscript><style>.world-loading {{display:none}}</style></noscript>
<script defer fetchpriority="high" src="../{ver('assets/js/garden.js')}"
  onerror="document.documentElement.dataset.worldPose='rest'; document.querySelector('.world-loading').textContent='3D unavailable. Showing a still image.'"></script>
</body>
</html>
"""
    (SITE / "garden").mkdir(exist_ok=True)
    (SITE / "garden/index.html").write_text(page, encoding="utf-8")

def build_404():
    page = f"""{head(f'Page not found | {AUTHOR}', 'Page not found.', '/', path=None)}
<body>
<div class="sky missing">
  <div class="painting" aria-hidden="true"></div>
  <header class="nav">{brand("/")}{MOOD}</header>
  <main class="lost">
    <div>
      <h1><span>404</span> Page not found</h1>
      <div class="actions">
        <a class="button" href="/">{BACK} Back home</a>
        {garden_link("/")}
      </div>
    </div>
    <img src="/{ver('assets/img/files.webp')}" width="1100" height="880" alt="A startled kitten searches through stacks of folders.">
  </main>
</div>
</body>
</html>
"""
    (SITE / "404.html").write_text(page, encoding="utf-8")

def main():
    version_stylesheet()
    for a in ARTICLES:
        a["langs"] = [l for l in LANGS if l in a and source(a["slug"], l).exists()]
        for lang in a["langs"]:
            build_article(a, lang, a["langs"])
    build_home(ARTICLES)
    build_garden()
    (SITE / "favicon.svg").write_text(CAT)
    build_404()
    (SITE / ".nojekyll").write_text("")          # tells GitHub Pages to serve the files as they are
    for a in ARTICLES:
        print(a["slug"] + ":", ", ".join(f"{l} {a[l]['minutes']} min" for l in a["langs"]))

if __name__ == "__main__":
    main()
