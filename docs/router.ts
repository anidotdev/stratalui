import { useEffect, useState } from 'react';

export interface RouteState {
  path: string;
  hash: string;
}

const eventName = 'stratalui:docs-route';

function readRoute(): RouteState {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return { path, hash: window.location.hash.slice(1) };
}

function scrollToHash(hash: string) {
  if (!hash) return;
  requestAnimationFrame(() => {
    document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ block: 'start' });
  });
}

export function navigate(to: string) {
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.assign(to);
    return;
  }
  if (url.pathname !== window.location.pathname) window.history.pushState({}, '', url);
  else window.history.replaceState({}, '', url);
  window.dispatchEvent(new Event(eventName));
  scrollToHash(url.hash.slice(1));
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const update = () => {
      setRoute(readRoute());
      scrollToHash(window.location.hash.slice(1));
    };
    window.addEventListener('popstate', update);
    window.addEventListener(eventName, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(eventName, update);
    };
  }, []);
  return route;
}
