import { Card } from "./ui/card";

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Governança, Propósito e Resultado com Integridade
            </h2>
          </div>
          
          <Card className="p-8 md:p-12 bg-slate-900/60 border-blue-900/30 backdrop-blur-sm shadow-2xl">
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p>
                Com mais de 20 anos de experiência, Erick Couto é especialista em Finanças Corporativas, 
                Governança, Contabilidade Estratégica e Gestão de Risco Fiscal, unindo técnica apurada, 
                princípios éticos e uma visão voltada para o futuro.
              </p>
              
              <p>
                Atuou como fiscal do CRC, consultor estratégico em reestruturações empresariais e é 
                fundador de uma consultoria focada no Terceiro Setor, apoiando fundações, igrejas e 
                organizações sociais na construção de estruturas sólidas e sustentáveis — com base em 
                valores bíblicos e boas práticas de gestão.
              </p>
              
              <p>
                Hoje, também atua como Diretor Executivo e Conselheiro Consultivo, ajudando líderes e 
                empresas a tomarem decisões estratégicas com segurança, ética e propósito.
              </p>
              
              <p>
                Além disso, é escritor, educador e mentor de líderes, acreditando que a verdadeira 
                transformação começa na mente e no coração de quem lidera.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}