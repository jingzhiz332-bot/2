import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Ruler, Monitor, Armchair, Eye } from 'lucide-react';
import { ErgonomicMetrics } from '../types';

interface ResultsPanelProps {
  metrics: ErgonomicMetrics;
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ metrics }) => {
  const data = [
    { name: '座椅高度', value: metrics.chairHeight, color: '#3b82f6', icon: <Armchair size={16} /> },
    { name: '桌子高度', value: metrics.deskHeight, color: '#10b981', icon: <Ruler size={16} /> },
    { name: '视线高度', value: metrics.monitorHeight, color: '#f59e0b', icon: <Eye size={16} /> },
    { name: '视距', value: metrics.viewingDistance, color: '#8b5cf6', icon: <Monitor size={16} /> },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full">
      <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
        <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
        推荐配置概览
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {data.map((item, idx) => (
          <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-indigo-100 transition-colors">
            <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
              {item.icon}
              {item.name}
            </div>
            <div className="text-2xl font-bold text-slate-800">
              {item.value} <span className="text-sm font-medium text-slate-400">cm</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 min-h-[200px] w-full">
        <h4 className="text-sm font-medium text-slate-500 mb-4">参数对比 (cm)</h4>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              tick={{ fontSize: 12, fill: '#64748b' }} 
              width={60} 
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ResultsPanel;
