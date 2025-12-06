import React from 'react';
import { BookOpen, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { ErgonomicMetrics } from '../types';

interface GuidancePanelProps {
  metrics: ErgonomicMetrics;
}

const GuidancePanel: React.FC<GuidancePanelProps> = ({ metrics }) => {
  const STANDARD_DESK_HEIGHT = 75;
  const deskDiff = STANDARD_DESK_HEIGHT - metrics.deskHeight;
  const needsFootrest = deskDiff > 3;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-indigo-900 flex items-center gap-2">
          <BookOpen className="text-indigo-500" size={20} />
          智能调整建议
        </h3>
      </div>

      <div className="space-y-4">
        {/* Footrest Advice */}
        {needsFootrest ? (
          <div className="bg-white/80 p-4 rounded-xl border border-orange-100 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-orange-500 shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-medium text-slate-800 text-sm">建议使用脚踏板</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  您的理想桌高为 <strong>{metrics.deskHeight}cm</strong>，远低于标准办公桌（75cm）。
                  为了够到桌面，您可能需要调高座椅。请务必使用脚踏板支撑双脚，防止大腿下侧受压导致血液循环不畅。
                </p>
              </div>
            </div>
          </div>
        ) : (
           <div className="bg-white/80 p-4 rounded-xl border border-green-100 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={18} />
              <div>
                <h4 className="font-medium text-slate-800 text-sm">桌椅高度匹配良好</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                   您的理想桌高与标准尺寸接近。请确保大臂自然下垂时，手肘能呈90-100度角自然接触桌面。
                </p>
              </div>
            </div>
          </div>
        )}

        {/* General Tips List */}
        <div className="bg-white/60 p-4 rounded-xl backdrop-blur-sm">
            <h4 className="font-medium text-indigo-900 text-sm mb-2">关键检查清单</h4>
            <ul className="space-y-2">
                <li className="flex items-center gap-2 text-xs text-slate-700">
                    <ArrowRight size={12} className="text-indigo-400" />
                    <span><strong>视线：</strong>屏幕顶端应与视线平齐，避免低头。</span>
                </li>
                 <li className="flex items-center gap-2 text-xs text-slate-700">
                    <ArrowRight size={12} className="text-indigo-400" />
                    <span><strong>腰部：</strong>坐到底，让椅背完全支撑腰椎。</span>
                </li>
                 <li className="flex items-center gap-2 text-xs text-slate-700">
                    <ArrowRight size={12} className="text-indigo-400" />
                    <span><strong>手腕：</strong>保持平直，不要压在桌缘。</span>
                </li>
            </ul>
        </div>
      </div>
      
      <p className="mt-4 text-xs text-indigo-600/70 leading-relaxed text-center">
        * 数据基于 BIFMA G1 人体工学标准计算
      </p>
    </div>
  );
};

export default GuidancePanel;
