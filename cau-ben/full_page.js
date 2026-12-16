// The links also work as a table of contents when scripts are disabled.
for (const group of document.querySelectorAll('[data-tabs]')) {
  const list = group.querySelector('[data-tablist]');
  const tabs = [...list.querySelectorAll('a[href^="#"]')];
  const panels = tabs.map(tab => group.querySelector(tab.hash));
  if (panels.some(panel => !panel)) continue;

  function select(active, focus = false) {
    tabs.forEach((tab, index) => {
      const selected = index === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    });
    if (focus) tabs[active].focus();
  }

  list.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.id = 'tab-' + panel.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;

    tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(index);
    });
    tab.addEventListener('keydown', event => {
      const targets = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
        ' ': index
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      select(targets[event.key], true);
    });
  });

  function selectLinkedPanel() {
    const index = tabs.findIndex(tab => tab.hash === window.location.hash);
    if (index >= 0) {
      select(index);
      panels[index].scrollIntoView({ block: 'nearest' });
    }
    return index >= 0;
  }

  if (!selectLinkedPanel()) select(0);
  window.addEventListener('hashchange', selectLinkedPanel);
}

const replay = document.querySelector('.end .replay');
replay?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelector('.mast .brand')?.focus({ preventScroll: true });
});
