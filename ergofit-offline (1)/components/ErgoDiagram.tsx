import React from 'react';
import { ErgonomicMetrics } from '../types';

interface ErgoDiagramProps {
  metrics: ErgonomicMetrics;
  userHeight: number;
  monitorTilt: number;
}

const ErgoDiagram: React.FC<ErgoDiagramProps> = ({ metrics, userHeight, monitorTilt }) => {
  const SCALE = 2.5; 
  const BASE_Y = 500; 
  const X_OFFSET = 100;

  const chairH = metrics.chairHeight * SCALE;
  const deskH = metrics.deskHeight * SCALE;
  const monitorTopH = metrics.monitorHeight * SCALE;
  const monitorSize = 40 * SCALE; 
  const dist = metrics.viewingDistance * SCALE;
  
  const torsoLen = (userHeight * 0.3) * SCALE;
  const thighLen = (userHeight * 0.23) * SCALE;
  const headSize = (userHeight * 0.13) * SCALE;
  const armLen = (userHeight * 0.18) * SCALE; 

  const seatY = BASE_Y - chairH;
  const hipX = X_OFFSET + 50;
  const kneeX = hipX + thighLen;
  const kneeY = seatY;
  const footX = kneeX;
  const footY = BASE_Y; 
  const shoulderY = seatY - torsoLen;
  const shoulderX = hipX;
  const headY = shoulderY - headSize/2;
  const elbowY = seatY - metrics.armrestHeight * SCALE;
  const elbowX = shoulderX + 10; 
  const eyeX = shoulderX + headSize/2; 
  
  const deskX = kneeX + 20; 
  const deskY = BASE_Y - deskH;
  
  const monitorX = shoulderX + dist; 
  const monitorTopY = BASE_Y - monitorTopH;
  const monitorCenterY = monitorTopY + monitorSize / 2;
  const pivotX = monitorX + 5;
  const pivotY = monitorCenterY;

  const rangeStartX = eyeX + (50 * SCALE);
  const rangeEndX = eyeX + (75 * SCALE);
  const rangeY = headY - 30; 

  return (
    <div className="w-full h-full flex items-center justify-center bg-slate-50 rounded-xl border border-slate-200 overflow-hidden relative select-none">
      <svg viewBox="0 0 600 550" className="w-full h-auto max-h-[500px]">
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L9,3 z" fill="#64748b" />
          </marker>
          <pattern id="rangePattern" patternUnits="userSpaceOnUse" width="4" height="4">
            <path d="M-1,1 l2,-2 M0,4 l4,-4 M3,5 l2,-2" stroke="#10b981" strokeWidth="1" opacity="0.2"/>
          </pattern>
          <linearGradient id="neutralZoneGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
          </linearGradient>
          <pattern id="woodTexture" patternUnits="userSpaceOnUse" width="40" height="10">
             <path d="M0,3 Q20,1 40,3" stroke="#64748b" strokeWidth="0.5" opacity="0.15" fill="none" />
             <path d="M0,7 Q20,9 40,7" stroke="#64748b" strokeWidth="0.5" opacity="0.15" fill="none" />
             <path d="M15,0 Q25,5 15,10" stroke="#64748b" strokeWidth="0.5" opacity="0.08" fill="none" />
          </pattern>
        </defs>

        <line x1="20" y1={BASE_Y} x2="580" y2={BASE_Y} stroke="#94a3b8" strokeWidth="2" />

        <g stroke="#334155" strokeWidth="4" fill="none" className="transition-all duration-300 hover:stroke-slate-500 hover:drop-shadow-md cursor-pointer">
          <title>人体工学椅 (推荐带头枕和腰托)</title>
          <polyline points={`${hipX - 20},${seatY} ${hipX + 30},${seatY}`} /> 
          <line x1={hipX - 10} y1={seatY} x2={hipX - 10} y2={BASE_Y} /> 
          <line x1={hipX - 20} y1={seatY} x2={hipX - 20} y2={shoulderY + 20} strokeWidth="3" /> 
        </g>

        <g stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" fill="none" className="transition-opacity duration-300 hover:opacity-90">
           <line x1={kneeX} y1={kneeY} x2={footX} y2={footY} />
           <line x1={hipX} y1={seatY} x2={kneeX} y2={kneeY} />
           <line x1={hipX} y1={seatY} x2={shoulderX} y2={shoulderY} />
           <line x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} />
           <line x1={elbowX} y1={elbowY} x2={elbowX + armLen} y2={elbowY} />
           <circle cx={shoulderX} cy={headY} r={headSize / 2} fill="#dbeafe" strokeWidth="3" />
           <line x1={eyeX} y1={headY} x2={monitorX} y2={monitorTopY + 20} stroke="#f59e0b" strokeWidth="2" strokeDasharray="5,5" opacity="0.6" />
        </g>

        <g fill="#e2e8f0" stroke="#475569" strokeWidth="2" className="transition-all duration-300 hover:fill-slate-100 hover:drop-shadow-md cursor-pointer group">
            <title>升降桌或合适高度的办公桌</title>
            <rect x={deskX} y={deskY} width="150" height="10" /> 
            <rect x={deskX} y={deskY} width="150" height="10" fill="url(#woodTexture)" stroke="none" pointerEvents="none" />
            
            <line x1={deskX + 20} y1={deskY + 10} x2={deskX + 20} y2={BASE_Y} /> 
            <line x1={deskX + 130} y1={deskY + 10} x2={deskX + 130} y2={BASE_Y} /> 
            
            <g className="cursor-help group-zone">
                <title>舒适操作区 (Neutral Reach Zone): 保持上臂自然下垂，避免过度伸展</title>
                <rect x={deskX} y={deskY - 20} width={85} height={20} fill="url(#neutralZoneGrad)" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" rx="4" className="transition-all duration-500 ease-in-out group-hover:stroke-[2.5px] group-hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                
                <g transform={`translate(${deskX + 8}, ${deskY - 5})`}>
                    <title>键盘区域: 建议放置在正前方，手腕保持平直</title>
                    <rect x="0" y="0" width="40" height="4" rx="1" fill="#f1f5f9" stroke="#64748b" strokeWidth="1" />
                    <line x1="4" y1="2" x2="36" y2="2" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,1" />
                </g>

                <g transform={`translate(${deskX + 55}, ${deskY - 5})`}>
                    <title>鼠标区域: 鼠标应靠近键盘摆放，减少肩部外展压力</title>
                    <rect x="-3" y="1" width="22" height="3" rx="1" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
                    <path d="M2,1 Q8,-8 14,1" fill="#64748b" stroke="#475569" strokeWidth="1" />
                    <line x1="8" y1="-2" x2="8" y2="0" stroke="#cbd5e1" strokeWidth="1" />
                </g>

                <text x={deskX + 42.5} y={deskY - 26} fontSize="12" fill="#059669" textAnchor="middle" fontWeight="bold" className="transition-transform duration-500 ease-out group-hover:-translate-y-1 select-none" stroke="none">
                    键鼠舒适区
                </text>
            </g>
        </g>

        <g>
            <g className="transition-all duration-300 hover:stroke-slate-500 hover:drop-shadow-sm">
                <line x1={pivotX} y1={pivotY} x2={pivotX} y2={deskY} stroke="#1e293b" strokeWidth="3" />
                <line x1={monitorX - 10} y1={deskY} x2={monitorX + 20} y2={deskY} stroke="#1e293b" strokeWidth="3" />
            </g>

            <g fill="#1e293b" transform={`rotate(${monitorTilt}, ${pivotX}, ${pivotY})`} className="transition-all duration-300 hover:fill-slate-700 cursor-help hover:drop-shadow-lg">
                <title>显示器倾角: {monitorTilt}° (推荐 10-20° 微仰)</title>
                <rect x={monitorX} y={monitorTopY} width="10" height={monitorSize} rx="2" />
            </g>
        </g>

        <g className="cursor-pointer">
            <title>视距: {metrics.viewingDistance}cm (推荐 50-75cm)</title>
            <rect x={rangeStartX} y={rangeY - 15} width={rangeEndX - rangeStartX} height={30} fill="url(#rangePattern)" rx="4" />
            <text x={(rangeStartX + rangeEndX) / 2} y={rangeY - 20} textAnchor="middle" fontSize="13" fill="#10b981" fontWeight="bold">
                推荐 50-75cm
            </text>

            <line x1={eyeX} y1={headY - 50} x2={monitorX} y2={headY - 50} stroke="#64748b" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
            <text x={(eyeX + monitorX) / 2} y={headY - 60} className="font-mono" textAnchor="middle" fill="#64748b" fontSize="15" fontWeight="500">
                {metrics.viewingDistance}cm
            </text>
            <text x={(eyeX + monitorX) / 2} y={headY - 35} fontSize="13" textAnchor="middle" fill="#64748b">
                当前视距
            </text>
            
            <line x1={rangeStartX} y1={rangeY} x2={rangeStartX} y2={headY - 50} stroke="#10b981" strokeWidth="1" strokeDasharray="2,2" opacity="0.5"/>
            <line x1={rangeEndX} y1={rangeY} x2={rangeEndX} y2={headY - 50} stroke="#10b981" strokeWidth="1" strokeDasharray="2,2" opacity="0.5"/>
        </g>

        <g stroke="#64748b" strokeWidth="1" fill="#64748b" fontSize="14" textAnchor="middle">
            <g className="cursor-help hover:opacity-80 transition-opacity">
                <title>座椅高度: {metrics.chairHeight}cm</title>
                <line x1={hipX - 40} y1={BASE_Y} x2={hipX - 40} y2={seatY} markerEnd="url(#arrow)" markerStart="url(#arrow)" />
                <text x={hipX - 60} y={(BASE_Y + seatY) / 2} className="font-mono" fontSize="15" fontWeight="500">{metrics.chairHeight}cm</text>
                <text x={hipX - 60} y={(BASE_Y + seatY) / 2 + 20} fontSize="13">座椅高度</text>
            </g>

            <g className="cursor-help hover:opacity-80 transition-opacity">
                <title>桌子高度: {metrics.deskHeight}cm</title>
                <line x1={deskX + 160} y1={BASE_Y} x2={deskX + 160} y2={deskY} markerEnd="url(#arrow)" markerStart="url(#arrow)" />
                <text x={deskX + 185} y={(BASE_Y + deskY) / 2} className="font-mono" fontSize="15" fontWeight="500">{metrics.deskHeight}cm</text>
                <text x={deskX + 185} y={(BASE_Y + deskY) / 2 + 20} fontSize="13">桌子高度</text>
            </g>

            <g className="cursor-help hover:opacity-80 transition-opacity group-armrest">
                  <title>扶手应与桌面齐平，以支撑手臂</title>
                  <line x1={hipX - 10} y1={seatY} x2={hipX - 10} y2={elbowY} stroke="#3b82f6" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1={hipX - 15} y1={seatY} x2={hipX - 5} y2={seatY} stroke="#3b82f6" />
                  <line x1={hipX - 15} y1={elbowY} x2={hipX - 5} y2={elbowY} stroke="#3b82f6" className="transition-all duration-300 group-hover:stroke-width-2 group-hover:stroke-indigo-500" />
                  <text x={hipX - 18} y={(seatY + elbowY) / 2 + 3} fontSize="12" fill="#3b82f6" textAnchor="end">扶手高</text>
            </g>

            <g className="cursor-help hover:opacity-80 transition-opacity">
                <title>显示器顶端高度: {metrics.monitorHeight}cm (建议与视线平齐)</title>
                <line x1={monitorX + 30} y1={BASE_Y} x2={monitorX + 30} y2={monitorTopY} markerEnd="url(#arrow)" markerStart="url(#arrow)" />
                <line x1={monitorX + 10} y1={monitorTopY} x2={monitorX + 30} y2={monitorTopY} strokeDasharray="2,2" />
                <text x={monitorX + 35} y={(BASE_Y + monitorTopY) / 2} className="font-mono" fontSize="15" fontWeight="500" textAnchor="start">{metrics.monitorHeight}cm</text>
                <text x={monitorX + 35} y={(BASE_Y + monitorTopY) / 2 + 20} fontSize="13" textAnchor="start">屏幕顶端</text>
            </g>
        </g>

      </svg>
      
      <div className="absolute bottom-2 right-4 text-slate-400 text-xs italic">
        * 悬停查看详情 | 尺寸单位: cm
      </div>
    </div>
  );
};

export default ErgoDiagram;
