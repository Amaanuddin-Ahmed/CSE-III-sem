/* Registration and user-initiated installation. */
(function () {
  'use strict';

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(error => {
        console.warn('[PWA] Service worker registration failed:', error);
      });
    });
  }

  const modal = document.getElementById('a2hsModal');
  const body = document.getElementById('a2hsModalBody');
  const closeButton = document.getElementById('closeA2hsModalBtn');
  const doneButton = document.getElementById('a2hsGotItBtn');
  const installButtons = ['headerInstallBtn', 'footerInstallBtn']
    .map(id => document.getElementById(id)).filter(Boolean);
  let opener;

  function isInstalled() {
    return window.__pwaInstalled || navigator.standalone === true ||
      window.matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
  }

  function updateButtons() {
    for (const button of installButtons) button.hidden = Boolean(isInstalled());
  }

  function openInstructions() {
    if (!body || !modal) return;
    const userAgent = navigator.userAgent;
    let steps;
    if (/iPhone|iPad|iPod/i.test(userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
      steps = ['In Safari, open the Share menu.', 'Choose Add to Home Screen, then tap Add.'];
    } else if (/Android/i.test(userAgent)) {
      steps = ['Open your browser menu.', 'Choose Install app or Add to Home screen if available, then confirm.'];
    } else {
      steps = ['Open the browser menu and look for an install option.', 'If your browser does not offer installation, bookmark this page to open it again.'];
    }
    const list = document.createElement('ol');
    for (const step of steps) {
      const item = document.createElement('li');
      item.textContent = step;
      list.appendChild(item);
    }
    body.replaceChildren(list);
    modal.style.display = 'flex';
    closeButton?.focus();
  }

  function closeInstructions() {
    if (!modal || modal.style.display !== 'flex') return;
    modal.style.display = 'none';
    opener?.focus();
  }

  async function install(event) {
    opener = event.currentTarget;
    const prompt = window.__deferredInstall;
    if (!prompt) { openInstructions(); return; }
    // A browser install event can be used only once, including after dismissal.
    window.__deferredInstall = null;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === 'accepted') {
        window.__pwaInstalled = true;
        updateButtons();
      }
    } catch (_) { openInstructions(); }
  }

  for (const button of installButtons) button.addEventListener('click', install);
  closeButton?.addEventListener('click', closeInstructions);
  doneButton?.addEventListener('click', closeInstructions);
  modal?.addEventListener('click', event => {
    if (event.target === modal) closeInstructions();
  });
  modal?.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.stopPropagation(); closeInstructions(); return; }
    if (event.key !== 'Tab') return;
    if (event.shiftKey && event.target === closeButton) {
      event.preventDefault();
      doneButton?.focus();
    } else if (!event.shiftKey && event.target === doneButton) {
      event.preventDefault();
      closeButton?.focus();
    }
  });
  window.addEventListener('mgit-installed', updateButtons);
  window.addEventListener('mgit-installable', updateButtons);
  updateButtons();
})();
