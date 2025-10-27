import { PropsWithChildren, ReactElement } from 'react';
import Header from './Header';
import Footer from './Footer';

export function Layout({ children }: PropsWithChildren): ReactElement {
  return (
    <div className="min-h-screen flex flex-col w-full bg-gray-50">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
