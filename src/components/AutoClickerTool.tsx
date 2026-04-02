import React from 'react';
import { MousePointer, Zap } from 'lucide-react';

interface AutoClickerToolProps {
  unlocked: boolean;
  active: boolean;
  energy: number;
  onToggle: () => void;
}

export const AutoClickerTool = ({ unlocked, active, energy, onToggle }: AutoClickerToolProps) => {
  if (!unlocked) return null;

  return (
    <div className="flex items-center gap-1 shrink-0">
      <button 
        onClick={onToggle}
        className={`h-8 px-2 rounded-xl flex items-center gap-1.5 border transition-all active:scale-95 ${
          active 
          ? 'bg-yellow-500 border-yellow-400 text-black shadow-[0_0_15px_rgba(234,179,8,0.3)]' 
          : 'bg-neutral-900 border-white/5 text-neutral-400 hover:bg-neutral-800'
        }`}
      >
        <MousePointer size={11} className={active ? 'animate-pulse' : ''} strokeWidth={2.5} />
        <span className="text-[8px] font-black uppercase tracking-tight">
          {active ? 'RUN' : 'AUTO'}
        </span>
      </button>

      <div className="flex items-center gap-1 bg-neutral-900/50 border border-white/5 px-1.5 py-1 rounded-xl h-8">
        <Zap size={9} className="text-yellow-500" fill="currentColor" />
        <span className="text-[9px] font-black text-neutral-300">{energy}</span>
      </div>
    </div>
  );
};