import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fake Store - Gildásio',
  description: 'Next app',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html>
      <body data-new-gr-c-s-check-loaded="14.1259.0" data-gr-ext-installed="">
        {children}
      </body>
    </html>
  );
}
