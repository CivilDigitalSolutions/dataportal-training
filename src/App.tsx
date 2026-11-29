import { useEffect, useState } from 'react';
import { GuidePage } from './pages/Guide';
import { HomePage, ProgressPage, ReferencePage } from './pages/Other';
import { RandomLoopPage } from './pages/RandomLoop';
import { ScenarioRunPage } from './pages/ScenarioRun';
import { ScenariosPage } from './pages/Scenarios';
import { usePwa } from './pwa';

/** Hash routing, so deep links work on any static host and offline. */
function useRoute() {
  const read = () => location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}

const NAV = [
  { href: '#/', label: 'Home', icon: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', match: (r: string) => r === '/' },
  { href: '#/scenarios', label: 'Scenarios', icon: 'M4 4h16v4H4zM4 10h16v4H4zM4 16h10v4H4z', match: (r: string) => r.startsWith('/scenarios') || r === '/random' },
  { href: '#/guide', label: 'Guide me', icon: 'M12 3v6M12 9c0 3-6 3-6 7v4M12 9c0 3 6 3 6 7v4', match: (r: string) => r === '/guide' },
  { href: '#/progress', label: 'Progress', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2', match: (r: string) => r === '/progress' },
  { href: '#/reference', label: 'Reference', icon: 'M5 3h11l3 3v15H5zM9 9h6M9 13h6M9 17h4', match: (r: string) => r === '/reference' },
];

function NavLinks({ route }: { route: string }) {
  return (
    <>
      {NAV.map((n) => (
        <a key={n.href} href={n.href} aria-current={n.match(route) ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={n.icon} />
          </svg>
          <span>{n.label}</span>
        </a>
      ))}
    </>
  );
}

export function App() {
  const route = useRoute();
  const pwa = usePwa();

  let page;
  const scenario = route.match(/^\/scenarios\/([\w-]+)$/);
  if (scenario) page = <ScenarioRunPage id={scenario[1]} />;
  else if (route === '/random') page = <RandomLoopPage />;
  else if (route === '/scenarios') page = <ScenariosPage />;
  else if (route === '/guide') page = <GuidePage />;
  else if (route === '/progress') page = <ProgressPage />;
  else if (route === '/reference') page = <ReferencePage />;
  else page = <HomePage />;

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => {
          e.preventDefault();
          const m = document.querySelector('main');
          m?.setAttribute('tabindex', '-1');
          m?.focus();
        }}>
        Skip to content
      </a>
      <header className="topbar">
        <div className="inner">
          <a className="logo" href="#/">
            DataPortal <span>Training</span>
          </a>
          <nav aria-label="Main" className="top-nav">
            <NavLinks route={route} />
          </nav>
          {pwa.canInstall && (
            <button className="install" onClick={pwa.install}>
              Install app
            </button>
          )}
        </div>
        {!pwa.online && <div className="banner">You’re offline. Everything in this app still works.</div>}
        {pwa.updateReady && (
          <div className="banner update" role="status">
            A new version of the training is available. <button onClick={pwa.update}>Update now</button>
          </div>
        )}
      </header>
      {page}
      <footer className="footer">
        <p>
          Draft training aid for DataPortal. Not legal advice. All scenarios, people and companies are fictional. Confirm the route with your SPoC or supervisor before
          acting.
        </p>
      </footer>
      {/* On phones the same links sit in a bottom tab bar, within thumb reach. */}
      <nav aria-label="Main" className="tab-bar">
        <NavLinks route={route} />
      </nav>
    </>
  );
}
