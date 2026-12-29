export function toggleDisclosure(button: HTMLButtonElement) {
  const grouping = button.closest(".accordion");
  const items = Array.from(
    grouping?.querySelectorAll<HTMLButtonElement>(
      "[data-slot=accordion-trigger]",
    ) ?? [button],
  );
  const scenes = grouping?.parentElement?.previousElementSibling;
  const hasScenes =
    scenes?.children.length === items.length &&
    scenes.firstElementChild?.hasAttribute("aria-hidden");
  const expand = hasScenes || button.getAttribute("aria-expanded") !== "true";
  items.forEach((el, i) => {
    const panel = document.getElementById(
      el.getAttribute("aria-controls") || "",
    );
    if (!panel) return;
    const on = el === button && expand;
    el.setAttribute("aria-expanded", String(on));
    panel.hidden = !on;
    panel.setAttribute("aria-hidden", String(!on));
    panel.style.setProperty("--disclosure-panel-height", on ? "auto" : "0px");
    for (const item of [
      panel,
      el,
      el.closest(".accordion__item"),
      el.querySelector("svg"),
    ]) {
      if (on) item?.setAttribute("data-expanded", "true");
      else item?.removeAttribute("data-expanded");
    }
    if (hasScenes && scenes) {
      const scene = scenes.children[i];
      scene.toggleAttribute("inert", !on);
      scene.setAttribute("aria-hidden", String(!on));
      scene.classList.toggle("opacity-100", on);
      scene.classList.toggle("opacity-0", !on);
      scene.classList.toggle("pointer-events-none", !on);
    }
  });
}
export function setupReviews(root: HTMLElement) {
  const prev = root.querySelector<HTMLButtonElement>(
    'button[aria-label="Previous reviews"]',
  );
  const next = root.querySelector<HTMLButtonElement>(
    'button[aria-label="Next reviews"]',
  );
  const track = prev?.parentElement?.parentElement?.nextElementSibling
    ?.firstElementChild as HTMLElement | null;
  if (!track || !prev || !next) return;
  let index = 0;
  track.classList.add("review-track");
  const move = (by: number) => {
    const visible = innerWidth >= 1024 ? 3 : innerWidth >= 640 ? 2 : 1;
    const max = Math.max(0, track.children.length - visible);
    index = Math.max(0, Math.min(index + by, max));
    track.style.transform = "translateX(" + (-100 * index) / visible + "%)";
    for (const [button, disabled] of [
      [prev, !index],
      [next, index === max],
    ] as const) {
      button.disabled = disabled;
      if (disabled) button.dataset.disabled = "true";
      else button.removeAttribute("data-disabled");
    }
  };
  for (const slide of track.children)
    (slide as HTMLElement).style.removeProperty("width");
  const resize = () => move(0);
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  let origin: number | undefined;
  track.onpointerdown = (e) => {
    origin = e.clientX;
  };
  track.onpointerup = (e) => {
    if (origin !== undefined && Math.abs(e.clientX - origin) > 45)
      move(e.clientX < origin ? 1 : -1);
    origin = undefined;
  };
  resize();
  window.addEventListener("resize", resize);
  return () => {
    window.removeEventListener("resize", resize);
    prev.onclick = next.onclick = null;
    track.onpointerdown = track.onpointerup = null;
  };
}
