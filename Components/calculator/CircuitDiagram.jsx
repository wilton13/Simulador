import React, { useEffect, useRef } from "react";

export default function CircuitDiagram({ circuitType }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 3;
    ctx.font = 'bold 16px Arial';

    const drawResistor = (x, y, horizontal = true) => {
      ctx.strokeStyle = '#10b981';
      ctx.fillStyle = '#10b981';
      
      if (horizontal) {
        ctx.strokeRect(x, y - 15, 60, 30);
        ctx.fillText('R', x + 20, y + 5);
      } else {
        ctx.strokeRect(x - 15, y, 30, 60);
        ctx.fillText('R', x - 5, y + 35);
      }
    };

    const drawInductor = (x, y, horizontal = true) => {
      ctx.strokeStyle = '#3b82f6';
      ctx.fillStyle = '#3b82f6';
      
      if (horizontal) {
        const numCoils = 4;
        const coilWidth = 15;
        for (let i = 0; i < numCoils; i++) {
          ctx.beginPath();
          ctx.arc(x + i * coilWidth, y, 7, Math.PI, 0, false);
          ctx.stroke();
        }
        ctx.fillText('L', x + 20, y - 15);
      } else {
        const numCoils = 4;
        const coilHeight = 15;
        for (let i = 0; i < numCoils; i++) {
          ctx.beginPath();
          ctx.arc(x, y + i * coilHeight, 7, -Math.PI/2, Math.PI/2, false);
          ctx.stroke();
        }
        ctx.fillText('L', x + 15, y + 30);
      }
    };

    const drawCapacitor = (x, y, horizontal = true) => {
      ctx.strokeStyle = '#ef4444';
      ctx.fillStyle = '#ef4444';
      
      if (horizontal) {
        ctx.beginPath();
        ctx.moveTo(x, y - 20);
        ctx.lineTo(x, y + 20);
        ctx.moveTo(x + 10, y - 20);
        ctx.lineTo(x + 10, y + 20);
        ctx.stroke();
        ctx.fillText('C', x - 5, y - 25);
      } else {
        ctx.beginPath();
        ctx.moveTo(x - 20, y);
        ctx.lineTo(x + 20, y);
        ctx.moveTo(x - 20, y + 10);
        ctx.lineTo(x + 20, y + 10);
        ctx.stroke();
        ctx.fillText('C', x + 25, y + 8);
      }
    };

    const drawSource = (x, y) => {
      ctx.strokeStyle = '#f59e0b';
      ctx.fillStyle = '#f59e0b';
      
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, 2 * Math.PI);
      ctx.stroke();
      
      ctx.fillText('V~', x - 15, y + 5);
    };

    const drawWire = (x1, y1, x2, y2) => {
      ctx.strokeStyle = '#000';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const drawNode = (x, y, radius = 5) => {
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    };

    if (circuitType === 'serie') {
      const startX = 50;
      const centerY = height / 2;
      
      drawSource(startX, centerY);
      
      drawWire(startX + 25, centerY, startX + 60, centerY);
      
      drawResistor(startX + 60, centerY, true);
      
      drawWire(startX + 120, centerY, startX + 140, centerY);
      
      drawInductor(startX + 140, centerY, true);
      
      drawWire(startX + 200, centerY, startX + 230, centerY);
      
      drawCapacitor(startX + 230, centerY, true);
      
      drawWire(startX + 240, centerY, width - 50, centerY);
      drawWire(width - 50, centerY, width - 50, height - 50);
      drawWire(width - 50, height - 50, startX - 25, height - 50);
      drawWire(startX - 25, height - 50, startX - 25, centerY);
      drawWire(startX - 25, centerY, startX - 25, centerY);
      
      ctx.fillStyle = '#000';
      ctx.font = '14px Arial';
      ctx.fillText('Circuito RLC em SÉRIE', width / 2 - 80, 30);
      ctx.fillText('(mesma corrente em todos)', width / 2 - 90, 50);
      
    } else if (circuitType === 'paralelo') {
      const startX = 80;
      const leftY = height / 2;
      const topY = 80;
      const midY = height / 2;
      const bottomY = height - 80;
      const rightX = width - 80;
      
      drawSource(startX, leftY);
      
      drawWire(startX + 25, leftY, startX + 80, leftY);
      drawNode(startX + 80, leftY);
      
      drawWire(startX + 80, leftY, startX + 80, topY);
      drawWire(startX + 80, leftY, startX + 80, midY);
      drawWire(startX + 80, leftY, startX + 80, bottomY);
      
      drawWire(startX + 80, topY, startX + 120, topY);
      drawResistor(startX + 120, topY, true);
      drawWire(startX + 180, topY, rightX, topY);
      
      drawWire(startX + 80, midY, startX + 120, midY);
      drawInductor(startX + 120, midY, true);
      drawWire(startX + 180, midY, rightX, midY);
      
      drawWire(startX + 80, bottomY, startX + 120, bottomY);
      drawCapacitor(startX + 120, bottomY, true);
      drawWire(startX + 130, bottomY, rightX, bottomY);
      
      drawNode(rightX, leftY);
      drawWire(rightX, topY, rightX, leftY);
      drawWire(rightX, midY, rightX, leftY);
      drawWire(rightX, bottomY, rightX, leftY);
      
      drawWire(rightX, leftY, rightX + 40, leftY);
      drawWire(rightX + 40, leftY, rightX + 40, height - 50);
      drawWire(rightX + 40, height - 50, startX - 25, height - 50);
      drawWire(startX - 25, height - 50, startX - 25, leftY);
      
      ctx.fillStyle = '#000';
      ctx.font = '14px Arial';
      ctx.fillText('Circuito RLC em PARALELO', width / 2 - 90, 30);
      ctx.fillText('(mesma tensão em todos)', width / 2 - 90, 50);
      
    } else if (circuitType === 'misto') {
      const startX = 50;
      const centerY = height / 2;
      const topBranchY = centerY - 60;
      const bottomBranchY = centerY + 60;
      
      drawSource(startX, centerY);
      
      drawWire(startX + 25, centerY, startX + 60, centerY);
      
      drawResistor(startX + 60, centerY, true);
      
      drawWire(startX + 120, centerY, startX + 160, centerY);
      drawNode(startX + 160, centerY);
      
      drawWire(startX + 160, centerY, startX + 160, topBranchY);
      drawWire(startX + 160, topBranchY, startX + 180, topBranchY);
      drawInductor(startX + 180, topBranchY, true);
      drawWire(startX + 240, topBranchY, startX + 300, topBranchY);
      
      drawWire(startX + 160, centerY, startX + 160, bottomBranchY);
      drawWire(startX + 160, bottomBranchY, startX + 180, bottomBranchY);
      drawCapacitor(startX + 180, bottomBranchY, true);
      drawWire(startX + 190, bottomBranchY, startX + 300, bottomBranchY);
      
      drawNode(startX + 300, centerY);
      drawWire(startX + 300, topBranchY, startX + 300, centerY);
      drawWire(startX + 300, bottomBranchY, startX + 300, centerY);
      
      drawWire(startX + 300, centerY, width - 50, centerY);
      drawWire(width - 50, centerY, width - 50, height - 50);
      drawWire(width - 50, height - 50, startX - 25, height - 50);
      drawWire(startX - 25, height - 50, startX - 25, centerY);
      
      ctx.fillStyle = '#000';
      ctx.font = '14px Arial';
      ctx.fillText('Circuito RLC MISTO', width / 2 - 70, 30);
      ctx.fillText('(R em série com L||C)', width / 2 - 80, 50);
    }

    ctx.fillStyle = '#10b981';
    ctx.fillRect(20, height - 30, 15, 15);
    ctx.fillStyle = '#000';
    ctx.font = '12px Arial';
    ctx.fillText('= Resistor', 40, height - 18);

    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(140, height - 30, 15, 15);
    ctx.fillStyle = '#000';
    ctx.fillText('= Indutor', 160, height - 18);

    ctx.fillStyle = '#ef4444';
    ctx.fillRect(250, height - 30, 15, 15);
    ctx.fillStyle = '#000';
    ctx.fillText('= Capacitor', 270, height - 18);

  }, [circuitType]);

  return (
    <div className="w-full">
      <canvas 
        ref={canvasRef} 
        width={500} 
        height={400}
        className="border rounded-lg bg-white w-full"
      />
    </div>
  );
}