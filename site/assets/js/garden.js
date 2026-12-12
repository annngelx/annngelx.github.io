// A visitor can use all three views with WebGL disabled or with motion reduced.
(async () => {
  const canvas = document.querySelector("#world");
  const html = document.documentElement;
  const views = document.querySelector(".views");
  const loading = document.querySelector(".world-loading");
  const q = new URLSearchParams(location.search);
  const still = q.has("still"), seconds = parseFloat(q.get("still"));
  const reduced = still || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const initial = ["cat", "globe"].includes(q.get("view")) ? q.get("view") : "garden";
  let seen = false, world, timer, ready = false;
  try {
    seen = sessionStorage.getItem("world-seen") === "1";
    sessionStorage.setItem("world-seen", "1");
  } catch {}
  function view(name) {
    for (const item of views.children) item.setAttribute("aria-pressed", String(item.dataset.view === name));
    if (world) world.setView(name);
    else document.body.dataset.preview = name;
  }
  function showControls() {
    clearTimeout(timer);
    loading.hidden = true;
    views.hidden = false;
  }
  const fallback = () => {
    if (canvas.hidden) return;
    html.dataset.worldPose = "rest";
    canvas.hidden = true;
    const selected = ready ? views.querySelector('[aria-pressed="true"]').dataset.view : initial;
    world?.dispose();
    world = null;
    view(selected);
    showControls();
  };
  view(initial);
  canvas.addEventListener("world:fail", fallback);
  canvas.addEventListener("webglcontextlost", fallback, {once:true});
  canvas.addEventListener("world:loaded", () => {
    ready = true;
    canvas.classList.add("ready");
    showControls();
  }, {once:true});
  addEventListener("skychange", e => world?.setMood(e.detail));
  addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelector(".leave").click();
  });
  views.addEventListener("click", e => {
    const button = e.target.closest("[data-view]");
    if (!button) return;
    const name = button.dataset.view;
    view(name);
    const url = new URL(location.href);
    if (name === "garden") url.searchParams.delete("view");
    else url.searchParams.set("view", name);
    history.replaceState(history.state, "", url);
  });
  if (!still && !q.has("manual") && (reduced || navigator.connection?.saveData)) return fallback();
  timer = setTimeout(fallback, 20000);
  try {
    const {startWorld} = await import(new URL(canvas.dataset.module, document.baseURI).href);
    if (canvas.hidden) return;
    world = startWorld(canvas, {
      reducedMotion: reduced, startTime: still && Number.isFinite(seconds) && seconds >= 0 ? seconds : (reduced ? 9 : 0),
      intro: initial !== "garden" ? 0 : (seen ? 3.2 : 7.5), quality: q.get("q") || undefined, manual: q.has("manual"),
      manualIntro: q.has("intro"), time: html.dataset.worldMood, band: () => [0.12, 0.84],
      marble: new URL(canvas.dataset.marble, document.baseURI).href
    });
    if (world) world.setView(initial);
    else fallback();
  } catch (err) { console.warn(err); fallback(); }
})();
