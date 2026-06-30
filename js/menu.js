// menu.js — Tab switcher for Hotel Dalchini menu page

(function () {
  const tabBar = document.getElementById('menuTabs');
  if (!tabBar) return;

  const buttons = tabBar.querySelectorAll('.menu-tab-btn');
  const panels = document.querySelectorAll('.menu-tab-panel');

  function activateTab(tabId) {
    buttons.forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    panels.forEach(function (panel) {
      panel.classList.toggle('active', panel.id === 'tab-' + tabId);
    });
  }

  tabBar.addEventListener('click', function (e) {
    const btn = e.target.closest('.menu-tab-btn');
    if (!btn) return;
    activateTab(btn.dataset.tab);

    // Scroll tab bar into view on mobile without jumping the whole page
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
})();
