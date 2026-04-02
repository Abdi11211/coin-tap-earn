import React from 'react';
import { Teleprompter } from './ui/teleprompter';
import { Sparkles, ArrowRight, AlertCircle, TrendingUp } from 'lucide-react';

interface PromptPreviewToolProps {
  gameState: {
    autoClickerActive: boolean;
    balance: number;
    energy: number;
    tapPower: number;
    autoClickerUnlocked: boolean;
  };
  onClick?: () => void;
}

export const PromptPreviewTool = ({ gameState, onClick }: PromptPreviewToolProps) => {
  const getDynamicMessages = () => {
    const msgs = [];
    
    // Context aware solutions
    if (gameState.energy < 100) {
      msgs.push("PROBLEM: Energy depleted! Upgrade now.");
    }
    
    if (gameState.balance >= gameState.tapPower * 1000) {
      msgs.push("EASY SOLVE: Tap power upgrade available!");
    }

    if (!gameState.autoClickerUnlocked && gameState.balance >= 50000) {
      msgs.push("STRATEGY: Unlock Auto-Clicker for 20x speed.");
    }

    if (gameState.autoClickerUnlocked && !gameState.autoClickerActive && gameState.energy > 500) {
        msgs.push("ALER: Auto-clicker is idle. Activate it!");
    }

    if (gameState.balance >= 100000) {
      msgs.push("READY: Withdrawal balance reached!");
    }

    // Default helpful tips
    msgs.push("TIP: Solution Hub has instant upgrades.");
    msgs.push("QUICK FIX: Tap the blue sparkles for help.");
    
    return msgs;
  };

  const messages = getDynamicMessages();
  const hasCritical = gameState.energy < 100 || (gameState.balance >= gameState.tapPower * 1000);

  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 w-full min-w-0 border px-2 py-1.5 rounded-2xl h-9 hover:bg-neutral-800 transition-all text-left group ${
        hasCritical 
        ? 'bg-indigo-600/10 border-indigo-500/30 shadow-[inset_0_0_10px_rgba(79,70,229,0.05)]' 
        : 'bg-neutral-900 border-white/5'
      }`}
    >
      <div className={`w-6 h-6 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
          hasCritical ? 'bg-indigo-600' : 'bg-neutral-800 group-hover:bg-neutral-700'
      }`}>
        {hasCritical ? (
            <AlertCircle size={12} className="text-white" />
        ) : (
            <Sparkles size={12} className="text-indigo-400" />
        )}
      </div>
      <div className="flex-1 min-w-0 overflow-hidden flex items-center gap-2">
        <Teleprompter 
          messages={messages} 
          speed={3000} 
          className={`text-[9px] font-black truncate flex-1 uppercase tracking-tight ${
            hasCritical ? 'text-indigo-300' : 'text-neutral-400'
          }`} 
        />
        <div className="shrink-0 flex items-center gap-1">
           <span className="text-[8px] font-black text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">FIX</span>
           <ArrowRight size={10} className="text-neutral-600 shrink-0 group-hover:text-indigo-400 transition-colors" />
        </div>
      </div>
    </button>
  );
};