/* RADLAB app: install button and offline service worker */
(function () {
  'use strict';

  /* ---------- Install button (phone app) ---------- */
  const installBtn = document.getElementById('install-btn');
  const installMsg = document.getElementById('install-msg');
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

  if (installBtn && installMsg) {
    if (isStandalone) {
      installBtn.hidden = true;
    } else {
      let deferredPrompt = null;
      const showInstallMsg = (text) => {
        installMsg.textContent = text;
        installMsg.hidden = false;
      };

      window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        deferredPrompt = event;
      });

      installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          try { await deferredPrompt.userChoice; } catch (err) { /* the user closed the prompt */ }
          deferredPrompt = null;
          return;
        }
        const ua = navigator.userAgent || '';
        const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        if (isIOS) {
          showInstallMsg('On iPhone or iPad: tap the Share button, then choose "Add to Home Screen".');
        } else {
          showInstallMsg('Open your browser menu and choose "Install app" or "Add to Home screen".');
        }
      });

      window.addEventListener('appinstalled', () => {
        installBtn.hidden = true;
        installMsg.hidden = true;
      });
    }
  }

  /* ---------- Offline app shell ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline caching is a bonus, not a requirement */ });
    });
  }
})();
