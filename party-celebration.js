(function () {
  'use strict';

  // The campaign runs through December 2 in the college's local time.
  const startsAt = Date.parse('2026-11-28T00:00:00+05:30');
  const endsAt = Date.parse('2026-12-03T00:00:00+05:30');
  const seenKey = 'mgit_dec2_celebration_seen_v1';
  const dialog = document.getElementById('dec2Celebration');
  const confetti = document.getElementById('dec2CelebrationConfetti');

  function inWindow() {
    const now = Date.now();
    return now >= startsAt && now < endsAt;
  }

  if (!dialog || !inWindow()) return;

  let observer;
  let expiryTimer;

  function closeIfExpired() {
    if (dialog.open && !inWindow()) dialog.close();
  }

  function stopWatching() {
    document.removeEventListener('visibilitychange', attempt);
    observer?.disconnect();
  }

  function addConfetti() {
    if (!confetti || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#5eead4', '#818cf8', '#fbbf24', '#fb7185', '#bfdbfe'];
    const pieces = document.createDocumentFragment();
    for (let index = 0; index < 28; index += 1) {
      const piece = document.createElement('span');
      piece.className = 'party-confetti-piece' + (index % 4 === 0 ? ' is-round' : '');
      piece.style.setProperty('--party-x', ((index * 37 + 11) % 100) + '%');
      piece.style.setProperty('--party-drift', (((index * 29) % 150) - 75) + 'px');
      piece.style.setProperty('--party-rotation', (180 + (index * 83) % 540) + 'deg');
      piece.style.setProperty('--party-delay', ((index % 7) * 75) + 'ms');
      piece.style.setProperty('--party-duration', (2.5 + (index % 6) / 5) + 's');
      piece.style.setProperty('--party-color', colors[index % colors.length]);
      pieces.appendChild(piece);
    }
    confetti.appendChild(pieces);
  }

  function showOnce() {
    if (!inWindow()) { stopWatching(); return; }
    if (document.hidden || dialog.open) return;
    const blockers = document.querySelectorAll('[role="dialog"], dialog[open], #practiceSessionScreen');
    if ([...blockers].some(node => node !== dialog && node.getClientRects().length)) {
      if (!observer) observer = new MutationObserver(attempt);
      blockers.forEach(node => observer.observe(node, { attributes: true, attributeFilter: ['style', 'hidden', 'open', 'class'] }));
      return;
    }
    try {
      // Storage may be disabled. Only display when a repeat visit can be recognized.
      if (localStorage.getItem(seenKey) !== '1') {
        localStorage.setItem(seenKey, '1');
        try {
          dialog.showModal();
        } catch (error) {
          localStorage.removeItem(seenKey);
          throw error;
        }
        addConfetti();
        document.documentElement.classList.add('party-celebration-open');
        expiryTimer = window.setTimeout(closeIfExpired, Math.max(0, endsAt - Date.now()));
        window.addEventListener('pageshow', closeIfExpired);
        document.addEventListener('visibilitychange', closeIfExpired);
      }
    } catch (_) { /* The rest of the site works without storage or modal support. */ }
    stopWatching();
  }

  function attempt() {
    if (document.hidden) return;
    // Serialize simultaneous first visits across tabs wherever Web Locks is available.
    if (navigator.locks) navigator.locks.request(seenKey, showOnce).catch(showOnce);
    else showOnce();
  }

  dialog.addEventListener('click', (event) => {
    if (event.target.closest('[data-celebration-dismiss], #dec2CelebrationClose, #dec2CelebrationContinue')) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    window.clearTimeout(expiryTimer);
    window.removeEventListener('pageshow', closeIfExpired);
    document.removeEventListener('visibilitychange', closeIfExpired);
    document.documentElement.classList.remove('party-celebration-open');
    confetti?.replaceChildren();
  });
  document.addEventListener('visibilitychange', attempt);
  attempt();
})();
