import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator } from "lucide-react";

export default function CircuitInputForm({ circuitData, setCircuitData, onCalculate }) {
  const handleInputChange = (field, value) => {
    setCircuitData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); onCalculate(); }} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nome do Circuito</Label>
        <Input
          id="name"
          value={circuitData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          placeholder="Ex: Circuito RLC 1"
          className="bg-gray-50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="circuit_type">Tipo de Configuração</Label>
        <Select
          value={circuitData.circuit_type}
          onValueChange={(value) => handleInputChange('circuit_type', value)}
        >
          <SelectTrigger className="bg-gray-50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="serie">Série (R-L-C em sequência)</SelectItem>
            <SelectItem value="paralelo">Paralelo (R||L||C)</SelectItem>
            <SelectItem value="misto">Misto (R em série com L||C)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="voltage">Tensão (V)</Label>
          <Input
            id="voltage"
            type="number"
            step="0.01"
            value={circuitData.voltage}
            onChange={(e) => handleInputChange('voltage', parseFloat(e.target.value))}
            className="bg-gray-50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="frequency">Frequência (Hz)</Label>
          <Input
            id="frequency"
            type="number"
            step="0.01"
            value={circuitData.frequency}
            onChange={(e) => handleInputChange('frequency', parseFloat(e.target.value))}
            className="bg-gray-50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="resistance">Resistência (R)</Label>
        <div className="flex gap-2">
          <Input
            id="resistance"
            type="number"
            step="0.01"
            value={circuitData.resistance}
            onChange={(e) => handleInputChange('resistance', parseFloat(e.target.value))}
            className="bg-gray-50 flex-1"
          />
          <Select
            value={circuitData.resistance_unit}
            onValueChange={(value) => handleInputChange('resistance_unit', value)}
          >
            <SelectTrigger className="w-24 bg-gray-50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mΩ">mΩ</SelectItem>
              <SelectItem value="Ω">Ω</SelectItem>
              <SelectItem value="kΩ">kΩ</SelectItem>
              <SelectItem value="MΩ">MΩ</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="inductance">Indutância (L)</Label>
        <div className="flex gap-2">
          <Input
            id="inductance"
            type="number"
            step="0.01"
            value={circuitData.inductance}
            onChange={(e) => handleInputChange('inductance', parseFloat(e.target.value))}
            className="bg-gray-50 flex-1"
          />
          <Select
            value={circuitData.inductance_unit}
            onValueChange={(value) => handleInputChange('inductance_unit', value)}
          >
            <SelectTrigger className="w-24 bg-gray-50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="µH">µH</SelectItem>
              <SelectItem value="mH">mH</SelectItem>
              <SelectItem value="H">H</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="capacitance">Capacitância (C)</Label>
        <div className="flex gap-2">
          <Input
            id="capacitance"
            type="number"
            step="0.01"
            value={circuitData.capacitance}
            onChange={(e) => handleInputChange('capacitance', parseFloat(e.target.value))}
            className="bg-gray-50 flex-1"
          />
          <Select
            value={circuitData.capacitance_unit}
            onValueChange={(value) => handleInputChange('capacitance_unit', value)}
          >
            <SelectTrigger className="w-24 bg-gray-50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pF">pF</SelectItem>
              <SelectItem value="nF">nF</SelectItem>
              <SelectItem value="µF">µF</SelectItem>
              <SelectItem value="mF">mF</SelectItem>
              <SelectItem value="F">F</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 h-12">
        <Calculator className="w-5 h-5 mr-2" />
        Calcular Circuito
      </Button>
    </form>
  );
}