import React, { useState, useMemo } from 'react';
import { Settings2, Ruler, Monitor, Armchair, ScanFace } from 'lucide-react';
import { calculateErgonomics } from './utils';
import { UserMeasurements } from './types';
import ErgoDiagram from './components/ErgoDiagram';
import ResultsPanel from './components/ResultsPanel';
import GuidancePanel from './components/GuidancePanel';

const App: React.FC = () => {
  const [height, setHeight] = useState<number>(175);
  const [monitorSize, setMonitorSize] = useState<number>(27);
  const [armrestHeight, setArmrestHeight] = useState<number>(Math.round(175 * 0.16));
  const [monitorTilt, setMonitorTilt] = useState<number>(15);

  const measurements: UserMeasurements = { height, monitorSize, armrestHeight, monitorTilt };
  
  const metrics = useMemo(() => calculateErgonomics(measurements), [height, monitorSize, armrestHeight]);

  const handleHeightChange = (newHeight: number) => {
    setHeight(newHeight);
    // Auto-adjust armrest default when height changes drastically
    setArmrestHeight(Math.round(newHeight * 0.16));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <header className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              ErgoFit Offline
            </h1>
            <p className="text-slate-500 mt-1">智能人体工学坐姿计算与健康助手</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-2 text-sm text-slate-400 bg-white px-3 py-1 rounded-full shadow-sm border border-slate-100">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            离线模式 (无需联网)
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-slate-800">
                <Settings2 className="text-slate-400" size={20} />
                数据录入
              </h2>
              
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-medium text-slate-600 flex items-center gap-2">
                        <Ruler size={16} />
                        身高 (cm)
                    </label>
                    <span className="text-2xl font-bold text-indigo-600 font-mono">{height}</span>
                  </div>
                  <input
                    type="range"
                    min="140"
                    max="210"
                    step="1"
                    value={height}
                    onChange={(e) => handleHeightChange(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>140cm</span>
                    <span>210cm</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-medium text-slate-600 flex items-center gap-2">
                        <Armchair size={16} />
                        坐姿肘高/扶手高 (cm)
                    </label>
                    <span className="text-2xl font-bold text-sky-600 font-mono">{armrestHeight}</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="45"
                    step="1"
                    value={armrestHeight}
                    onChange={(e) => setArmrestHeight(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>15cm</span>
                    <span>45cm</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    * 指大臂自然下垂时，手肘到椅面的垂直距离
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-medium text-slate-600 flex items-center gap-2">
                        <Monitor size={16} />
                        显示器尺寸 (英寸)
                    </label>
                    <span className="text-2xl font-bold text-purple-600 font-mono">{monitorSize}</span>
                  </div>
                  <input
                    type="range"
                    min="13"
                    max="49"
                    step="1"
                    value={monitorSize}
                    onChange={(e) => setMonitorSize(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>13"</span>
                    <span>49"</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-medium text-slate-600 flex items-center gap-2">
                        <ScanFace size={16} />
                        显示器仰角 (°)
                    </label>
                    <span className="text-2xl font-bold text-slate-700 font-mono">{monitorTilt}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="30"
                    step="1"
                    value={monitorTilt}
                    onChange={(e) => setMonitorTilt(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500/20"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>0°</span>
                    <span>30°</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    * 适当仰角可减少眩光和颈部疲劳 (建议 10-20°)
                  </p>
                </div>
              </div>
            </div>

            <GuidancePanel metrics={metrics} />
            
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 lg:col-span-1 h-[400px] lg:h-auto">
               <ErgoDiagram metrics={metrics} userHeight={height} monitorTilt={monitorTilt} />
            </div>

            <div className="md:col-span-2 lg:col-span-1">
                <ResultsPanel metrics={metrics} />
            </div>
            
            <div className="md:col-span-2 bg-blue-50/50 border border-blue-100 p-4 rounded-xl text-sm text-blue-800/80">
                <p className="flex gap-2">
                    <span className="font-bold">💡 快速提示:</span>
                    <span>
                        计算结果基于标准模型。实际调整时请优先保证大腿与小腿呈90°+，大臂自然下垂。
                        如果桌子过高，请抬高椅子并使用脚踏板。
                    </span>
                </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
