import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { findRoute } from '../seo/routes.mjs';

/**
 * Keeps the route's JSON-LD (src/seo/routes.mjs) in <head> after client-side
 * navigation. The build already bakes the same objects into each route's HTML.
 */
export function useRouteJsonLd() {
  const { pathname } = useLocation();
  const serialized = JSON.stringify(findRoute(pathname)?.jsonLd ?? []);
  useEffect(() => {
    document.head.querySelectorAll('script[data-route-jsonld]').forEach((el) => el.remove());
    const added = (JSON.parse(serialized) as Record<string, unknown>[]).map((obj) => {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.setAttribute('data-route-jsonld', '');
      el.textContent = JSON.stringify(obj);
      document.head.appendChild(el);
      return el;
    });
    return () => added.forEach((el) => el.remove());
  }, [serialized]);
}
