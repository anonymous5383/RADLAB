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
      const ua = navigator.userAgent || '';
      const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const isInApp = /FBAN|FBAV|FB_IAB|Instagram|Line\/|WhatsApp|MicroMessenger|Telegram|Twitter|TikTok|Snapchat|GSA\/|; wv\)/i.test(ua);

      const showInstallMsg = (html) => {
        installMsg.innerHTML = html;
        installMsg.hidden = false;
      };

      const showInstallHelp = () => {
        if (isIOS) {
          showInstallMsg('<strong>Install on iPhone or iPad</strong><ol><li>Open this page in Safari.</li><li>Tap the Share button (the square with an up arrow).</li><li>Tap <em>Add to Home Screen</em>, then tap <em>Add</em>.</li></ol>');
          return;
        }
        if (isInApp) {
          showInstallMsg('<strong>Open this page in Chrome</strong><p>This page is inside another app, so it cannot install RADLAB. Tap the menu (⋮ or ⋯) and choose <em>Open in Chrome</em>. Or copy the link and paste it into Chrome.</p>');
          return;
        }
        if (/Android/i.test(ua)) {
          showInstallMsg('<strong>Install from Chrome</strong><ol><li>Tap the three-dot menu (⋮) at the top right of Chrome.</li><li>Tap <em>Install app</em> or <em>Add to Home screen</em>.</li><li>Tap <em>Install</em> or <em>Add</em> to confirm.</li></ol><p>If you do not see that option, open this link in full Chrome. Links opened from other apps can hide it.</p>');
          return;
        }
        showInstallMsg('<strong>Install from your browser</strong><p>Tap the install icon in the address bar, or open the browser menu and choose <em>Install RADLAB</em> or <em>Install app</em>.</p>');
      };

      window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        deferredPrompt = event;
      });

      installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
          const promptEvent = deferredPrompt;
          deferredPrompt = null;
          installMsg.hidden = true;
          promptEvent.prompt();
          try { await promptEvent.userChoice; } catch (err) { /* the user closed the prompt */ }
          return;
        }
        showInstallHelp();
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
