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
