(() => {
  const root = document.documentElement;
  const zh = root.lang.startsWith("zh");
  const control = document.querySelector(".mood");
  const apply = mood => {
    root.dataset.worldMood = mood;
    const day = mood === "day";
    const label = zh ? (day ? "切换到夜间模式" : "切换到日间模式")
                     : (day ? "Switch to night mode" : "Switch to day mode");
    control.title = label;
    control.setAttribute("aria-label", label);
    window.dispatchEvent(new CustomEvent("skychange", {detail: mood}));
  };
  apply(root.dataset.worldMood);
  control.hidden = false;
  control.addEventListener("click", () => {
    const mood = root.dataset.worldMood === "day" ? "night" : "day";
    const art = document.querySelector(".painting");
    if (art && document.startViewTransition && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      document.startViewTransition(async () => {
        apply(mood);
        // Hold the previous painting until the selected crop has decoded.
        const background = getComputedStyle(art).backgroundImage;
        if (background.startsWith('url("')) {
          const img = new Image();
          img.src = background.slice(5, -2);
          await img.decode().catch(() => {});
        }
      });
    } else apply(mood);
    try { localStorage.setItem("world-mood", mood); } catch {}
    const url = new URL(location.href);
    if (url.searchParams.has("time")) {
      url.searchParams.set("time", mood);
      history.replaceState(history.state, "", url);
    }
  });
  // A page restored from the back-forward cache may predate the new preference.
  addEventListener("pageshow", e => {
    if (e.persisted) {
      try {
        const mood = localStorage.getItem("world-mood");
        if (["night", "day"].includes(mood) && root.dataset.worldMood !== mood) apply(mood);
      } catch {}
    }
  });
})();
