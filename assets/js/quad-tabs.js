// Tabs that swap between sections of a page (one tab per quad on 5" FPV Quads, with sub tabs inside).
// Markup: .quad-tabs holds buttons with data-tab="<panel id>"; panels are .quad-panel elements.
// Tabs can be nested. A URL hash naming a panel, or anything inside one, opens every tab leading to it.
(() => {
  const bars = [...document.querySelectorAll(".quad-tabs")].map((el) => ({
    buttons: [...el.querySelectorAll("[data-tab]")],
  }));
  const panel = (button) => document.getElementById(button.dataset.tab);
  const show = (bar, button) => {
    bar.buttons.forEach((b) => {
      b.setAttribute("aria-selected", String(b === button));
      panel(b).hidden = b !== button;
    });
  };
  const openHash = () => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (!target) return;
    const leading = bars
      .map((bar) => [bar, bar.buttons.find((b) => panel(b).contains(target))])
      .filter(([, button]) => button);
    leading.forEach(([bar, button]) => show(bar, button));
    if (leading.length) target.scrollIntoView();
  };
  bars.forEach((bar) => bar.buttons.forEach((b) => b.addEventListener("click", () => {
    show(bar, b);
    history.replaceState(null, "", "#" + b.dataset.tab);
  })));
  window.addEventListener("hashchange", openHash);
  openHash();
})();
