// A visitor can use all three views with WebGL disabled or with motion reduced.
(async () => {
  const canvas = document.querySelector("#world");
  const html = document.documentElement;
  const views = document.querySelector(".views");
  const loading = document.querySelector(".world-loading");
  const q = new URLSearchParams(location.search);
  const still = q.has("still"), seconds = parseFloat(q.get("still"));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const manual = q.has("manual");
  const initial = ["cat", "globe"].includes(q.get("view")) ? q.get("view") : "garden";
  let selected = initial, world, slowTimer, timeout, presented = false;
  function status(text = "") {
    loading.textContent = text;
    loading.hidden = !text;
  }
  function stopWaiting() {
    clearTimeout(slowTimer);
    clearTimeout(timeout);
  }
  function view(name) {
    selected = name;
    for (const item of views.querySelectorAll("[data-view]")) item.setAttribute("aria-pressed", String(item.dataset.view === name));
    if (!presented) document.body.dataset.preview = name;
    world?.setView(name);
  }
  function showStills(message) {
    if (canvas.hidden) return;
    stopWaiting();
    presented = false;
    html.dataset.worldPose = "rest";
    document.body.dataset.preview = selected;
    canvas.hidden = true;
    status(message);
    world?.dispose();
    world = null;
  }
  const fallback = () => showStills("3D unavailable. Showing still views.");
  view(initial);
  canvas.addEventListener("world:fail", fallback);
  canvas.addEventListener("webglcontextlost", fallback, {once:true});
  canvas.addEventListener("world:loaded", () => {
    if (canvas.hidden) return;
    stopWaiting();
    presented = true;
    canvas.classList.add("ready");
    status(!manual && world.state === "intro" ? "Choose a view to skip the flight." : "");
    if (!manual && !still && initial === "garden") {
      try { sessionStorage.setItem("world-seen", "1"); } catch {}
    }
  }, {once:true});
  canvas.addEventListener("world:state", e => {
    if (presented && e.detail === "ready") status();
  });
  addEventListener("skychange", e => world?.setMood(e.detail));
  addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelector(".leave").click();
  });
  views.addEventListener("click", e => {
    const button = e.target.closest("[data-view]");
    if (!button) return;
    const name = button.dataset.view;
    // A choice made on a poster also sets the first live frame, even while
    // the module or texture is in flight. Garden itself can skip the descent.
    if (!presented) html.dataset.worldPose = "rest";
    view(name);
    world?.skip();
    if (canvas.hidden) status();
    const url = new URL(location.href);
    if (name === "garden") url.searchParams.delete("view");
    else url.searchParams.set("view", name);
    history.replaceState(history.state, "", url);
  });
  views.hidden = false;
  if (!still && !manual) {
    if (motion.matches || navigator.connection?.saveData) return showStills();
    motion.addEventListener("change", e => { if (e.matches) showStills(); });
  }
  status("Loading 3D… Choose a view now.");
  slowTimer = setTimeout(() => status("3D is still loading. Try a view below."), 4000);
  timeout = setTimeout(fallback, 20000);
  try {
    const {startWorld} = await import(new URL(canvas.dataset.module, document.baseURI).href);
    if (canvas.hidden) return;
    status("Preparing the 3D scene…");
    const reduced = still || motion.matches;
    world = startWorld(canvas, {
      reducedMotion: reduced, startTime: still && Number.isFinite(seconds) && seconds >= 0 ? seconds : (reduced ? 9 : 0),
      intro: html.dataset.worldPose === "intro" ? (manual ? 7.5 : 4.5) : 0, quality: q.get("q") || undefined, manual,
      manualIntro: q.has("intro"), time: html.dataset.worldMood, band: () => [0.12, 0.84],
      marble: new URL(canvas.dataset.marble, document.baseURI).href
    });
    if (world) world.setView(selected);
    else fallback();
  } catch (err) { console.warn(err); fallback(); }
})();
