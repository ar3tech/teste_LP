import { Button } from "./ui/button";
import { Mail, Phone, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="text-white py-16 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6">
            Pronto para Transformar sua Gestão?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Entre em contato e descubra como posso ajudar você a alcançar resultados 
            com propósito e integridade.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-none shadow-xl shadow-blue-600/25">
              <Mail className="mr-2 h-4 w-4" />
              Enviar Email
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black transition-colors">
              <Phone className="mr-2 h-4 w-4" />
              Agendar Conversa
            </Button>
          </div>
          
          <div className="border-t border-blue-800/40 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div>
                <h4 className="font-bold text-lg text-white">Erick Couto</h4>
                <p className="text-gray-400">
                  Finanças Corporativas • Governança • Propósito
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" className="text-blue-400 hover:bg-blue-400/10 hover:text-blue-300">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-blue-400 hover:bg-blue-400/10 hover:text-blue-300">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="text-center mt-8 pt-8 border-t border-blue-800/40">
              <p className="text-gray-500 text-sm">
                © 2025 Erick Couto. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}