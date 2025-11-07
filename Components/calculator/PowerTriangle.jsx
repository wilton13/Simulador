import React, { useEffect, useRef } from "react";

export default function PowerTriangle({ results }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !results) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const P = Math.abs(results.active_power);
    const Q = Math.abs(results.reactive_power);
    const S = Math.abs(results.apparent_power);

    const scale = Math.min(width, height) * 0.4 / Math.max(P, Math.abs(Q), S, 1);
    const originX = width * 0.2;
    const originY = height * 0.7;

    const pLength = P * scale;
    const qLength = Q * scale;

    ctx.strokeStyle = '#3b82f6';
    ctx.fillStyle = '#3b82f6';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(originX + pLength, originY);
    ctx.strokeStyle = '#10b981';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(originX + pLength, originY);
    ctx.lineTo(originX + pLength, originY - qLength);
    ctx.strokeStyle = results.reactive_power >= 0 ? '#8b5cf6' : '#ef4444';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(originX + pLength, originY - qLength);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 4;
    ctx.stroke();

    const drawArrow = (x1, y1, x2, y2, color) => {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const arrowLength = 15;
      
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3;
      
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(
        x2 - arrowLength * Math.cos(angle - Math.PI / 6),
        y2 - arrowLength * Math.sin(angle - Math.PI / 6)
      );
      ctx.moveTo(x2, y2);
      ctx.lineTo(
        x2 - arrowLength * Math.cos(angle + Math.PI / 6),
        y2 - arrowLength * Math.sin(angle + Math.PI / 6)
      );
      ctx.stroke();
    };

    drawArrow(originX, originY, originX + pLength, originY, '#10b981');
    drawArrow(originX + pLength, originY, originX + pLength, originY - qLength, 
              results.reactive_power >= 0 ? '#8b5cf6' : '#ef4444');
    drawArrow(originX, originY, originX + pLength, originY - qLength, '#3b82f6');

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 14px Arial';
    ctx.fillText(`P = ${P.toFixed(2)} W`, originX + pLength / 2 - 40, originY + 25);

    ctx.fillStyle = results.reactive_power >= 0 ? '#8b5cf6' : '#ef4444';
    ctx.fillText(`Q = ${Q.toFixed(2)} VAR`, originX + pLength + 15, originY - qLength / 2);

    ctx.fillStyle = '#3b82f6';
    const midX = originX + pLength / 2;
    const midY = originY - qLength / 2;
    ctx.fillText(`S = ${S.toFixed(2)} VA`, midX - 30, midY - 15);

    const angle = Math.atan2(Q, P) * (180 / Math.PI);
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 12px Arial';
    ctx.fillText(`φ = ${angle.toFixed(1)}°`, originX + 40, originY - 15);

    const arcRadius = 40;
    ctx.beginPath();
    ctx.arc(originX, originY, arcRadius, -Math.atan2(qLength, pLength), 0, qLength > 0);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.stroke();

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
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Potência Ativa (P)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-4 h-4 rounded ${results?.reactive_power >= 0 ? 'bg-purple-500' : 'bg-red-500'}`}></div>
          <span>Potência Reativa (Q)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>Potência Aparente (S)</span>
        </div>
      </div>
    </div>
  );
}