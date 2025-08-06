import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { BookOpen, TrendingUp, Heart, Building, Briefcase, Users } from "lucide-react";

export function CoursesSection() {
  const courses = [
    {
      icon: Heart,
      title: "Imersão Finanças e Reino de Deus",
      description: "Princípios eternos para decisões financeiras com propósito"
    },
    {
      icon: TrendingUp,
      title: "Imersão Como Não Perder Dinheiro ao Empreender",
      description: "Blindagem prática para quem quer crescer sem quebrar"
    },
    {
      icon: BookOpen,
      title: "Mordomia e Multiplicação – O Plano de Deus para suas Finanças",
      description: "Administre, multiplique e abençoe como um servo fiel"
    },
    {
      icon: Building,
      title: "Crescimento Estratégico com Propósito Divino",
      description: "Negócios prósperos, éticos e alinhados ao chamado"
    },
    {
      icon: Briefcase,
      title: "BPO Financeiro: Monte seu Próprio Negócio",
      description: "Comece do zero e construa uma operação financeira profissional"
    },
    {
      icon: Users,
      title: "Conselheiro Fiscal: Estrutura e Aplicação",
      description: "O papel estratégico da fiscalização no bom governo das organizações"
    }
  ];

  return (
    <section id="cursos" className="py-20 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Cursos Disponíveis
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Plataforma Erick Couto | Conhecimento com Propósito
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {courses.map((course, index) => {
            const IconComponent = course.icon;
            return (
              <Card key={index} className="h-full bg-slate-900/70 border-blue-800/30 hover:border-blue-600/50 hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-300 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-blue-600/30 rounded-lg border border-blue-500/20">
                      <IconComponent className="h-5 w-5 text-blue-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-400">
                      Curso {index + 1}
                    </span>
                  </div>
                  <CardTitle className="text-lg leading-tight text-white">
                    {course.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col justify-between flex-1">
                  <p className="text-gray-300 mb-6">
                    {course.description}
                  </p>
                  <Button variant="outline" className="w-full border-blue-500/50 text-blue-400 hover:bg-blue-400 hover:text-black transition-colors">
                    Saiba Mais
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-none shadow-xl shadow-blue-600/25">
            Acessar Plataforma de Cursos
          </Button>
        </div>
      </div>
    </section>
  );
}