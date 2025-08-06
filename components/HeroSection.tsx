import { Button } from "./ui/button";

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Começar hoje, para<br />
            <span className="text-blue-400 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              não se arrepender
            </span><br />
            amanhã.
          </h1>
          
          <div className="max-w-3xl mx-auto">
            <blockquote className="text-lg md:text-xl text-gray-300 italic leading-relaxed">
              "Transforme conhecimento em liberdade:<br />
              aprenda com quem vive o que ensina e<br />
              acesse conteúdos que geram resultado<br />
              com propósito."
            </blockquote>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white border-none shadow-xl shadow-blue-600/25">
              Conhecer Cursos
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black">
              Saiba Mais
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}