import { useEffect, useState } from 'react';

interface InstallPrompt extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferred: InstallPrompt | null = null;
let waiting: ServiceWorker | null = null;
/** Set when the officer taps Update, so only that takeover reloads the page (not the first install). */
let updating = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((f) => f());

addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferred = e as InstallPrompt;
  notify();
});
addEventListener('appinstalled', () => {
  deferred = null;
  notify();
});

/** Registers the service worker (production builds only) and watches for updates. */
export function registerServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      const track = (sw: ServiceWorker | null) => {
        if (!sw) return;
        sw.addEventListener('statechange', () => {
          // Only offer an update if a previous version was already in control.
          if (sw.state === 'installed' && navigator.serviceWorker.controller) {
            waiting = sw;
            notify();
          }
        });
      };
      if (reg.waiting && navigator.serviceWorker.controller) {
        waiting = reg.waiting;
        notify();
      }
      reg.addEventListener('updatefound', () => track(reg.installing));
      // An installed app is rarely reloaded, so ask for a new version whenever it comes back
      // to the foreground, and every hour while it stays open.
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check());
      setInterval(check, 60 * 60 * 1000);
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (updating) {
          updating = false;
          location.reload();
        }
      });
    } catch {
      /* the app still works online without a service worker */
    }
  });
}

export function usePwa() {
  const [, force] = useState(0);
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const f = () => force((x) => x + 1);
    const on = () => setOnline(navigator.onLine);
    listeners.add(f);
    addEventListener('online', on);
    addEventListener('offline', on);
    return () => {
      listeners.delete(f);
      removeEventListener('online', on);
      removeEventListener('offline', on);
    };
  }, []);
  return {
    online,
    canInstall: !!deferred,
    install: async () => {
      if (!deferred) return;
      await deferred.prompt();
      await deferred.userChoice;
      deferred = null;
      notify();
    },
    updateReady: !!waiting,
    update: () => {
      updating = true;
      waiting?.postMessage('SKIP_WAITING');
    },
  };
}
