import { ReactElement } from "react";

export default function Footer(): ReactElement {
  return (
    <footer className="bg-[#a9cba6] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">FakeStore</h3>
            <p className="text-white-400">Sua loja online de confiança com os melhores produtos e preços.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-white-400">
              <li><a href="#" className="hover:text-white transition">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-white transition">Contato</a></li>
              <li><a href="/ofertas" className="hover:text-white transition">Ofertas</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Atendimento</h4>
            <ul className="space-y-2 text-white-400">
              <li><a href="#" className="hover:text-white transition">Trocas e Devoluções</a></li>
              <li><a href="#" className="hover:text-white transition">Envios</a></li>
              <li><a href="#" className="hover:text-white transition">Pagamentos</a></li>
              <li><a href="#" className="hover:text-white transition">Garantia</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Redes Sociais</h4>
            <div className="flex space-x-4 text-2xl">
              <a href="#" className="hover:text-purple-400 transition">📘</a>
              <a href="#" className="hover:text-purple-400 transition">📷</a>
              <a href="#" className="hover:text-purple-400 transition">🐦</a>
              <a href="#" className="hover:text-purple-400 transition">💼</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white-800 mt-8 pt-8 text-center text-white-400">
          <p>© 2025 FakeStore. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}