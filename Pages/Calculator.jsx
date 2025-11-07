import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Save, Calculator as CalcIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

import CircuitInputForm from "../components/calculator/CircuitInputForm";
import ResultsDisplay from "../components/calculator/ResultsDisplay";
import PowerTriangle from "../components/calculator/PowerTriangle";
import PhasorDiagram from "../components/calculator/PhasorDiagram";
import CircuitDiagram from "../components/calculator/CircuitDiagram";

export default function Calculator() {
  const [circuitData, setCircuitData] = useState({
    name: "",
    circuit_type: "serie",
    voltage: 220,
    frequency: 60,
    resistance: 10,
    resistance_unit: "Ω",
    inductance: 50,
    inductance_unit: "mH",
    capacitance: 100,
    capacitance_unit: "µF",
  });

  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const queryClient = useQueryClient();

  const saveCircuitMutation = useMutation({
    mutationFn: (data) => base44.entities.Circuit.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['circuits'] });
      alert('Circuito salvo com sucesso!');
    },
  });

  const convertToBaseUnit = (value, unit, type) => {
    if (type === 'resistance') {
      const factors = { 'mΩ': 0.001, 'Ω': 1, 'kΩ': 1000, 'MΩ': 1000000 };
      return value * (factors[unit] || 1);
    } else if (type === 'inductance') {
      const factors = { 'µH': 0.000001, 'mH': 0.001, 'H': 1 };
      return value * (factors[unit] || 1);
    } else if (type === 'capacitance') {
      const factors = { 'pF': 0.000000000001, 'nF': 0.000000001, 'µF': 0.000001, 'mF': 0.001, 'F': 1 };
      return value * (factors[unit] || 1);
    }
    return value;
  };

  const calculateCircuit = () => {
    const { voltage, frequency, circuit_type } = circuitData;
    
    const resistance = convertToBaseUnit(circuitData.resistance, circuitData.resistance_unit, 'resistance');
    const inductance = convertToBaseUnit(circuitData.inductance, circuitData.inductance_unit, 'inductance');
    const capacitance = convertToBaseUnit(circuitData.capacitance, circuitData.capacitance_unit, 'capacitance');
    
    const omega = 2 * Math.PI * frequency;
    
    const XL = omega * inductance;
    const XC = 1 / (omega * capacitance);
    
    let Z_real, Z_imag, Z_magnitude, Z_angle;
    
    if (circuit_type === "serie") {
      Z_real = resistance;
      Z_imag = XL - XC;
      Z_magnitude = Math.sqrt(Z_real ** 2 + Z_imag ** 2);
      Z_angle = Math.atan2(Z_imag, Z_real) * (180 / Math.PI);
    } else if (circuit_type === "paralelo") {
      const YR = resistance !== 0 ? 1 / resistance : 0;
      const YL = XL !== 0 ? -1 / XL : 0;
      const YC = XC !== 0 ? 1 / XC : 0;
      const Y_real = YR;
      const Y_imag = YC + YL;
      const Y_magnitude = Math.sqrt(Y_real ** 2 + Y_imag ** 2);
      Z_magnitude = Y_magnitude !== 0 ? 1 / Y_magnitude : 0;
      Z_angle = -Math.atan2(Y_imag, Y_real) * (180 / Math.PI);
      Z_real = Z_magnitude * Math.cos(Z_angle * Math.PI / 180);
      Z_imag = Z_magnitude * Math.sin(Z_angle * Math.PI / 180);
    } else {
      const R_serie = resistance / 2;
      const X_serie = (XL - XC) / 2;
      
      const R_paralelo = resistance / 2;
      const X_paralelo = XL - XC;
      
      const Z_paralelo_mag = Math.sqrt(R_paralelo ** 2 + X_paralelo ** 2);
      const Z_paralelo_real = (R_paralelo * R_paralelo) / Z_paralelo_mag;
      const Z_paralelo_imag = (R_paralelo * X_paralelo) / Z_paralelo_mag;
      
      Z_real = R_serie + Z_paralelo_real;
      Z_imag = X_serie + Z_paralelo_imag;
      Z_magnitude = Math.sqrt(Z_real ** 2 + Z_imag ** 2);
      Z_angle = Math.atan2(Z_imag, Z_real) * (180 / Math.PI);
    }
    
    const I_magnitude = Z_magnitude !== 0 ? voltage / Z_magnitude : 0;
    const I_angle = -Z_angle;
    
    const S = voltage * I_magnitude;
    const P = S * Math.cos(Z_angle * Math.PI / 180);
    const Q = S * Math.sin(Z_angle * Math.PI / 180);
    const FP = Math.cos(Z_angle * Math.PI / 180);
    
    const calculatedResults = {
      ...circuitData,
      resistance_base: resistance,
      inductance_base: inductance,
      capacitance_base: capacitance,
      impedance_magnitude: Z_magnitude,
      impedance_angle: Z_angle,
      impedance_real: Z_real,
      impedance_imag: Z_imag,
      current_magnitude: I_magnitude,
      current_angle: I_angle,
      apparent_power: S,
      active_power: P,
      reactive_power: Q,
      power_factor: FP,
      xl: XL,
      xc: XC,
    };
    
    setResults(calculatedResults);
    setShowResults(true);
  };

  const saveCircuit = () => {
    if (!results) return;
    if (!circuitData.name) {
      alert('Por favor, insira um nome para o circuito');
      return;
    }
    
    const dataToSave = {
      name: circuitData.name,
      circuit_type: circuitData.circuit_type,
      voltage: circuitData.voltage,
      frequency: circuitData.frequency,
      resistance: results.resistance_base,
      inductance: results.inductance_base,
      capacitance: results.capacitance_base,
      impedance_magnitude: results.impedance_magnitude,
      impedance_angle: results.impedance_angle,
      current_magnitude: results.current_magnitude,
      current_angle: results.current_angle,
      apparent_power: results.apparent_power,
      active_power: results.active_power,
      reactive_power: results.reactive_power,
      power_factor: results.power_factor,
    };
    
    saveCircuitMutation.mutate(dataToSave);
  };

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Calculadora de Circuitos RLC
          </h1>
          <p className="text-gray-600">
            Análise completa de circuitos CA monofásicos
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardTitle className="flex items-center gap-2">
                <CalcIcon className="w-5 h-5 text-blue-600" />
                Parâmetros do Circuito
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <CircuitInputForm 
                circuitData={circuitData}
                setCircuitData={setCircuitData}
                onCalculate={calculateCircuit}
              />
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
              <CardTitle className="text-purple-800">Diagrama do Circuito</CardTitle>
            </CardHeader>
            <CardContent className="p-6 flex items-center justify-center">
              <CircuitDiagram circuitType={circuitData.circuit_type} />
            </CardContent>
          </Card>
        </div>

        {showResults && results && (
          <div className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="border-b bg-gradient-to-r from-green-50 to-emerald-50">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-green-800">Resultados da Análise</CardTitle>
                  <Button
                    onClick={saveCircuit}
                    disabled={saveCircuitMutation.isPending}
                    className="bg-green-600 hover:bg-green-700"
                    size="sm"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Circuito
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <ResultsDisplay results={results} />
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
                  <CardTitle className="text-purple-800">Triângulo de Potências</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <PowerTriangle results={results} />
                </CardContent>
              </Card>

              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-cyan-50">
                  <CardTitle className="text-blue-800">Diagrama Fasorial</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <PhasorDiagram results={results} />
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {!showResults && (
          <Alert className="bg-blue-50 border-blue-200">
            <AlertDescription className="text-blue-800">
              Preencha os parâmetros do circuito e clique em "Calcular" para ver os resultados
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}