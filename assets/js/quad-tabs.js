// Tabs that swap between sections of a page (used for one tab per quad on 5" FPV Quads).
// Markup: .quad-tabs holds buttons with data-tab="<panel id>"; panels are .quad-panel elements.
// A URL hash naming a panel opens that tab.
document.querySelectorAll(".quad-tabs").forEach((bar) => {
  const buttons = [...bar.querySelectorAll("[data-tab]")];
  const show = (id) => {
    buttons.forEach((b) => {
      const on = b.dataset.tab === id;
      b.setAttribute("aria-selected", String(on));
      document.getElementById(b.dataset.tab).hidden = !on;
    });
  };
  buttons.forEach((b) => b.addEventListener("click", () => {
    show(b.dataset.tab);
    history.replaceState(null, "", "#" + b.dataset.tab);
  }));
  const fromHash = location.hash.slice(1);
  if (buttons.some((b) => b.dataset.tab === fromHash)) show(fromHash);
});
