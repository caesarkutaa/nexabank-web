'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useSiteConfig } from '../app/hooks/Usesiteconfig';

/**
 * Renders nothing. Points the browser-tab icon at the favicon uploaded in admin settings.
 * It only changes the `href` of icon links — it never removes elements that React/Next
 * manage, which is what caused the "removeChild" crash.
 */
export default function DynamicFavicon() {
  const { config } = useSiteConfig();
  const pathname = usePathname();
  const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') ?? 'http://localhost:3001';
  const raw = (config as any)?.faviconUrl as string | undefined;

  useEffect(() => {
    if (!raw) return;
    const href = /^https?:\/\//i.test(raw) ? raw : `${API_BASE}${raw}`;

    const links = document.querySelectorAll<HTMLLinkElement>("link[rel~='icon']");
    if (links.length > 0) {
      links.forEach(l => { if (l.href !== href) l.href = href; });
    } else {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.href = href;
      document.head.appendChild(link);
    }
  }, [raw, API_BASE, pathname]);

  return null;
}