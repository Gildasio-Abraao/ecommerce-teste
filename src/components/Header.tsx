'use client';
import Link from 'next/link';
import { ReactElement, useState } from 'react';

export default function Header(): ReactElement {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-gray-600">
            Fake Store
          </Link>

          <div className="hidden md:flex space-x-6">
            <Link href="#" className="text-gray-600 hover:text-gray-800">
              Home
            </Link>
            <Link href="/ofertas" className="text-gray-600 hover:text-gray-800">
              Ofertas
            </Link>
            <Link href="#" className="text-gray-600 hover:text-gray-800">
              Categorias
            </Link>
            <Link href="#" className="text-gray-600 hover:text-gray-800">
              Contato
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pt-4 pb-3 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-800 hover:bg-gray-50 px-3 py-2 rounded-md"
              >
                Home
              </Link>
              <Link
                href="/ofertas"
                className="text-gray-600 hover:text-gray-800 hover:bg-gray-50 px-3 py-2 rounded-md"
              >
                Ofertas
              </Link>
              <Link
                href="/categorias"
                className="text-gray-600 hover:text-gray-800 hover:bg-gray-50 px-3 py-2 rounded-md"
              >
                Categorias
              </Link>
              <Link
                href="/contato"
                className="text-gray-600 hover:text-gray-800 hover:bg-gray-50 px-3 py-2 rounded-md"
              >
                Contato
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
