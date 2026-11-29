'use client';

import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

type Theme = 'dark' | 'light';
const KEY = 'theme';

function apply(t: Theme) {
  const root = document.documentElement;
  root.classList.toggle('light', t === 'light');
  try { localStorage.setItem(KEY, t); } catch {}
}

/** Sun/moon button. The saved choice is applied before first paint by the script in layout.tsx. */
export default function ThemeToggle({ size = 36 }: { size?: number }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark');
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    apply(next);
    setTheme(next);
  };

  const isLight = theme === 'light';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      style={{
        width: size, height: size, flexShrink: 0,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)',
        borderRadius: 9, color: 'rgba(255,255,255,.7)', cursor: 'pointer', padding: 0,
      }}
    >
      {isLight ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}