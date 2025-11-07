import React, { useEffect, useRef } from "react";

export default function PhasorDiagram({ results }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !results) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 80;

    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    const circles = [1, 2, 3];
    circles.forEach(r => {
      ctx.beginPath();
      ctx.arc(centerX, centerY, r * scale, 0, 2 * Math.PI);
      ctx.strokeStyle = '#e5e7eb';
      ctx.stroke();
    });

    const drawPhasor = (magnitude, angle, color, label) => {
      const angleRad = angle * Math.PI / 180;
      const endX = centerX + magnitude * scale * Math.cos(angleRad);
      const endY = centerY - magnitude * scale * Math.sin(angleRad);

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.stroke();

      const arrowLength = 15;
      const arrowAngle = Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(endX, endY);
      ctx.lineTo(
        endX - arrowLength * Math.cos(angleRad - arrowAngle),
        endY + arrowLength * Math.sin(angleRad - arrowAngle)
      );
      ctx.moveTo(endX, endY);
      ctx.lineTo(
        endX - arrowLength * Math.cos(angleRad + arrowAngle),
        endY + arrowLength * Math.sin(angleRad + arrowAngle)
      );
      ctx.strokeStyle = color;
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.font = 'bold 14px Arial';
      const labelX = endX + 20 * Math.cos(angleRad);
      const labelY = endY - 20 * Math.sin(angleRad);
      ctx.fillText(label, labelX, labelY);
    };

    const vMagnitude = results.voltage / 100;
    drawPhasor(vMagnitude, 0, '#ef4444', `V = ${results.voltage.toFixed(1)}V ∠0°`);

    const iMagnitude = results.current_magnitude;
    const iAngle = results.current_angle;
    drawPhasor(iMagnitude, iAngle, '#3b82f6', 
               `I = ${results.current_magnitude.toFixed(2)}A ∠${results.current_angle.toFixed(1)}°`);

    const zMagnitude = results.impedance_magnitude / 50;
    const zAngle = results.impedance_angle;
    drawPhasor(zMagnitude, zAngle, '#10b981', 
               `Z = ${results.impedance_magnitude.toFixed(2)}Ω ∠${results.impedance_angle.toFixed(1)}°`);

    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Arial';
    ctx.fillText('0°', centerX + 5, centerY - 5);
    ctx.fillText('90°', centerX + 5, 20);
    ctx.fillText('180°', 10, centerY - 5);
    ctx.fillText('270°', centerX + 5, height - 10);

  }, [results]);

  return (
    <div className="flex flex-col items-center">
      <canvas 
        ref={canvasRef} 
        width={500} 
        height={350}
        className="border rounded-lg bg-white"
      />
      <div className="mt-4 flex flex-wrap gap-4 justify-center text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span>Tensão (V)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>Corrente (I)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Impedância (Z)</span>
        </div>
      </div>
    </div>
  );
}