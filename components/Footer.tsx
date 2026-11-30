
import Link from 'next/link';
import Logo from './Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Logo />
            </div>
            <p className="text-gray-400">
              Soluções inteligentes em segurança eletrônica para sua casa ou empresa.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#about" className="text-gray-400 hover:text-white transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-gray-400 hover:text-white transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="#products" className="text-gray-400 hover:text-white transition-colors">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-400 hover:text-white transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">Câmeras de Segurança</li>
              <li className="text-gray-400">Cerca Elétrica</li>
              <li className="text-gray-400">Controle de Acesso</li>
              <li className="text-gray-400">Automação Residencial</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="https://wa.me/5544988435752"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  (44) 98843-5752
                </Link>
              </li>
              <li>
                <Link
                  href="https://wa.me/5544998686343"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  (44) 99868-6343
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:ipseg1578@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Ipseg1578@gmail.com
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.google.com/maps/search/?api=1&query=Av.+S%C3%A3o+Francisco%2C+841+-+Jd+California%2C+Sarandi+-+PR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Av. São Francisco, 841 - Jd California
                  <br />
                  Sarandi - PR
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} IPSEG. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
