import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="fixed top-0 w-full bg-black/20 backdrop-blur-md border-b border-blue-900/30 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold text-white">
              Erick Couto
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Home
            </a>
            <a
              href="#sobre"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Sobre
            </a>
            <a
              href="#servicos"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Serviços
            </a>
            <a
              href="#cursos"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Cursos
            </a>
          </nav>

          <Button
            asChild
            className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white border-none"
          >
            <a
              href="https://wa.link/aloux0"
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale Comigo
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}