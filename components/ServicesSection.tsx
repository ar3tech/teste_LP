import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart3, Shield, Target } from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      icon: BarChart3,
      title: "Diagnóstico de Gestão e Governança",
      description: "Avaliação completa da estrutura organizacional:",
      items: [
        "Alinhamento entre sócios, gestores e conselhos",
        "Maturidade em governança corporativa",
        "Sustentabilidade e visão de longo prazo"
      ]
    },
    {
      icon: Shield,
      title: "Gestão de Risco Fiscal e Estratégico",
      description: "",
      items: [
        "Mapeamento de riscos ocultos e exposições legais",
        "Conformidade tributária e segurança jurídica",
        "Apoio na tomada de decisões em momentos críticos"
      ]
    },
    {
      icon: Target,
      title: "Estratégia Empresarial com Propósito",
      description: "",
      items: [
        "Suporte em processos de transição, expansão ou reestruturação",
        "Definição de estratégias sustentáveis e alinhadas à cultura da empresa",
        "Fortalecimento de uma liderança ética e consciente"
      ]
    }
  ];

  return (
    <section id="servicos" className="py-20 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Serviços
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Soluções especializadas para transformar sua gestão com ética e propósito
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="h-full bg-slate-900/70 border-blue-800/40 hover:border-blue-600/60 transition-all duration-300 shadow-xl backdrop-blur-sm">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-blue-600/20 rounded-full w-fit border border-blue-500/30">
                    <IconComponent className="h-8 w-8 text-blue-400" />
                  </div>
                  <CardTitle className="text-lg text-white">{service.title}</CardTitle>
                  {service.description && (
                    <p className="text-gray-400">{service.description}</p>
                  )}
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-2">
                        <div className="h-1.5 w-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}