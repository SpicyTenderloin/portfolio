// Light or dark mode, remembered on this device
document.querySelector('.theme-toggle').addEventListener('click', () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch (e) {}
});

(function () {
  var items = [], index = 0, overlay = null;

  function captionFor(a) {
    var fig = a.closest("figure");
    var cap = fig && fig.querySelector("figcaption");
    return cap ? cap.textContent.trim() : "";
  }

  function show() {
    var a = items[index];
    var img = overlay.querySelector("img");
    img.src = a.href;
    img.alt = a.querySelector("img") ? a.querySelector("img").alt : "";
    overlay.querySelector(".lightbox-caption").textContent = captionFor(a);
    overlay.querySelector(".lightbox-count").textContent = items.length > 1 ? (index + 1) + " / " + items.length : "";
    overlay.classList.toggle("single", items.length < 2);
  }

  function close() {
    if (overlay) { overlay.remove(); overlay = null; document.body.style.overflow = ""; }
  }

  function step(d) {
    index = (index + d + items.length) % items.length;
    show();
  }

  function open(trigger) {
    var group = trigger.closest(".gallery") || document;
    items = Array.prototype.slice.call(group.querySelectorAll("a.lightbox-trigger"));
    index = Math.max(0, items.indexOf(trigger));
    overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";
    overlay.innerHTML =
      '<button class="lightbox-btn lightbox-close" aria-label="Close">&times;</button>' +
      '<button class="lightbox-btn lightbox-prev" aria-label="Previous">&#8249;</button>' +
      '<figure class="lightbox-figure"><img><figcaption><span class="lightbox-caption"></span>' +
      '<span class="lightbox-count"></span></figcaption></figure>' +
      '<button class="lightbox-btn lightbox-next" aria-label="Next">&#8250;</button>';
    overlay.addEventListener("click", function (e) {
      if (e.target.closest(".lightbox-prev")) return step(-1);
      if (e.target.closest(".lightbox-next")) return step(1);
      if (e.target.closest(".lightbox-figure img")) return;
      close();
    });
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    show();
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("a.lightbox-trigger");
    if (trigger) { e.preventDefault(); open(trigger); }
  });

  document.addEventListener("keydown", function (e) {
    if (!overlay) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });
})();

function openTargetDetails() {
  if (!location.hash) return;
  var el;
  try {
    el = document.querySelector(location.hash);
  } catch (err) {
    return;
  }
  if (el && el.tagName === "DETAILS") {
    el.open = true;
    el.scrollIntoView();
  }
}

window.addEventListener("DOMContentLoaded", openTargetDetails);
window.addEventListener("hashchange", openTargetDetails);

// Embedded in-browser apps (.app-embed iframes) post their content height so
// the iframe can grow to fit, leaving the page as the only scrollbar.
window.addEventListener("message", function (e) {
  if (e.origin !== location.origin || !e.data || e.data.type !== "app-embed:height") return;
  var frames = document.querySelectorAll(".app-embed iframe");
  for (var i = 0; i < frames.length; i++) {
    if (frames[i].contentWindow === e.source) {
      frames[i].style.height = Math.max(400, Math.ceil(e.data.height) + 2) + "px";
    }
  }
});

// Touch screens: swipe left or right for the next or previous tab. A page with its own tabs moves between those,
// a main page moves along the menu, and other project pages ignore it.
(() => {
  const ignore = "canvas, video, iframe, input, select, textarea, .assembly-viewer.in-use, .assembly-legend, .step-viewer, .lightbox-overlay, .model-overlay";
  let start = null;

  const scrollsSideways = (el) => {
    for (; el && el !== document.body; el = el.parentElement) {
      if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
    }
    return false;
  };

  const go = (step) => {
    const bar = [...document.querySelectorAll(".quad-tabs")].filter((el) => el.offsetParent).pop();
    if (bar) {
      const tabs = [...bar.querySelectorAll("[data-tab]")];
      const next = tabs[tabs.findIndex((b) => b.getAttribute("aria-selected") === "true") + step];
      if (!next) return;
      next.click();
      const header = document.querySelector(".site-header").getBoundingClientRect().bottom;
      const top = bar.getBoundingClientRect().top - Math.max(header, 0) - 12;
      if (top < 0) window.scrollBy(0, top);
      return;
    }
    const links = [...document.querySelectorAll(".site-nav a")];
    const here = links.findIndex((a) => a.pathname === location.pathname);
    if (here >= 0 && links[here + step]) location.href = links[here + step].href;
  };

  document.addEventListener("touchstart", (e) => {
    if (!matchMedia("(hover: none) and (pointer: coarse)").matches) return;   // touch laptops swipe back a page instead
    const t = e.touches[0];
    const zoomed = window.visualViewport && window.visualViewport.scale > 1.05;
    const edge = t.clientX < 24 || t.clientX > window.innerWidth - 24;   // the phone's own back gesture
    start = e.touches.length > 1 || zoomed || edge || e.target.closest(ignore) || scrollsSideways(e.target)
      ? null : { x: t.clientX, y: t.clientY, time: e.timeStamp };
  }, { passive: true });

  document.addEventListener("touchcancel", () => { start = null; });

  document.addEventListener("touchend", (e) => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x, dy = e.changedTouches[0].clientY - start.y;
    const quick = e.timeStamp - start.time < 1000;
    start = null;
    if (quick && Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) go(dx < 0 ? 1 : -1);
  });
})();
