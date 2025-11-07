import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Calculator, TrendingUp, Activity } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Calculator,
      title: "Cálculos Precisos",
      description: "Impedância equivalente, corrente total e análise completa de potências",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Múltiplas Configurações",
      description: "Suporte para circuitos RLC em série, paralelo e misto",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Activity,
      title: "Visualizações Gráficas",
      description: "Triângulo de potências e diagrama fasorial interativos",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Zap,
      title: "Diagrama do Circuito",
      description: "Visualização topológica correta dos componentes RLC",
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-6">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            CircuitLab AC
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Aplicativo profissional para análise e resolução de circuitos CA monofásicos RLC
          </p>
        </div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mb-8">
          <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardTitle className="text-2xl">Sobre o Aplicativo</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <p className="text-gray-700 leading-relaxed mb-4">
              O <strong>CircuitLab AC</strong> é uma ferramenta completa desenvolvida para estudantes e profissionais 
              da área de engenharia elétrica que precisam analisar circuitos de corrente alternada com componentes 
              RLC (Resistor, Indutor e Capacitor).
            </p>
            <p className="text-gray-700 leading-relaxed">
              Com interface intuitiva e cálculos precisos, o aplicativo oferece análise completa incluindo 
              impedância equivalente, corrente total, potências (aparente, ativa e reativa), fator de potência, 
              além de visualizações gráficas do triângulo de potências e diagrama fasorial.
            </p>
          </CardContent>
        </Card>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Funcionalidades Principais
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="shadow-xl border-0 bg-gradient-to-br from-blue-500 to-indigo-600 text-white mb-8">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              Cálculos Implementados
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-semibold mb-2">📐 Impedância Equivalente (Z)</h4>
                <p className="text-sm text-blue-100">Magnitude e ângulo da impedância total</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-semibold mb-2">⚡ Corrente Total (I)</h4>
                <p className="text-sm text-blue-100">Magnitude e ângulo da corrente no circuito</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-semibold mb-2">🔋 Potências (S, P, Q)</h4>
                <p className="text-sm text-blue-100">Aparente, ativa e reativa</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-semibold mb-2">📊 Fator de Potência (FP)</h4>
                <p className="text-sm text-blue-100">Eficiência energética do circuito</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-xl border-0 bg-gradient-to-br from-purple-500 to-pink-600 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Grupo 4</h3>
            <div className="space-y-2">
              <p className="text-lg font-medium">Lidia Fonseca</p>
              <p className="text-lg font-medium">Crystian Teixeira</p>
              <p className="text-lg font-medium">Lenoir Marques</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}