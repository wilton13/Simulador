{
  "name": "Circuit",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "Nome do circuito"
    },
    "circuit_type": {
      "type": "string",
      "enum": [
        "serie",
        "paralelo",
        "misto"
      ],
      "description": "Tipo de configura\u00e7\u00e3o do circuito"
    },
    "voltage": {
      "type": "number",
      "description": "Tens\u00e3o (V)"
    },
    "frequency": {
      "type": "number",
      "description": "Frequ\u00eancia (Hz)"
    },
    "resistance": {
      "type": "number",
      "description": "Resist\u00eancia (\u03a9)"
    },
    "inductance": {
      "type": "number",
      "description": "Indut\u00e2ncia (H)"
    },
    "capacitance": {
      "type": "number",
      "description": "Capacit\u00e2ncia (F)"
    },
    "impedance_magnitude": {
      "type": "number",
      "description": "Magnitude da imped\u00e2ncia (\u03a9)"
    },
    "impedance_angle": {
      "type": "number",
      "description": "\u00c2ngulo da imped\u00e2ncia (graus)"
    },
    "current_magnitude": {
      "type": "number",
      "description": "Magnitude da corrente (A)"
    },
    "current_angle": {
      "type": "number",
      "description": "\u00c2ngulo da corrente (graus)"
    },
    "apparent_power": {
      "type": "number",
      "description": "Pot\u00eancia aparente S (VA)"
    },
    "active_power": {
      "type": "number",
      "description": "Pot\u00eancia ativa P (W)"
    },
    "reactive_power": {
      "type": "number",
      "description": "Pot\u00eancia reativa Q (VAR)"
    },
    "power_factor": {
      "type": "number",
      "description": "Fator de pot\u00eancia"
    }
  },
  "required": [
    "name",
    "circuit_type",
    "voltage",
    "frequency"
  ]
}