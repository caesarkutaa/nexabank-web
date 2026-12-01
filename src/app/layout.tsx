import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';
import PinSetupGate from '../components/Pinsetupgate';
import DynamicFavicon from '../components/DynamicFavicon';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title:       { default: 'Securesphere', template: '%s | Securesphere' },
  description: 'Professional USA Banking — Secure, Fast, Reliable',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // LIGHT is the default for everyone (new devices, new visitors, private windows).
    // 1) className="light" is on <html> straight from the server, so there is no dark flash.
    // 2) The script below re-asserts light, and only switches to dark when the visitor
    //    has explicitly chosen dark with the toggle (saved as 'dark' in localStorage).
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(localStorage.getItem('theme')==='dark'){d.classList.remove('light')}else{d.classList.add('light')}}catch(e){document.documentElement.classList.add('light')}`,
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <DynamicFavicon />
        {children}
        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={4000}
          toastOptions={{
            style: {
              background:   '#111826',
              border:       '1px solid rgba(255,255,255,0.1)',
              color:        '#e2e8f0',
              borderRadius: '12px',
            },
          }} 
        />
      </body>
    </html>
  );
}
