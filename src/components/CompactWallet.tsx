import React from 'react';
import { Wallet } from 'lucide-react';

interface CompactWalletProps {
  balance: number;
  onClick: () => void;
}

export const CompactWallet = ({ balance, onClick }: CompactWalletProps) => {
  const exchangeRate = 0.00001;
  const usdtValue = (balance * exchangeRate).toFixed(2);

  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 bg-neutral-900/50 hover:bg-neutral-800 border border-white/5 px-2.5 py-1.5 rounded-xl transition-colors active:scale-95"
    >
      <div className="w-6 h-6 rounded-lg bg-yellow-500 flex items-center justify-center shadow-[0_0_10px_rgba(234,179,8,0.2)]">
        <Wallet size={12} className="text-black" strokeWidth={2.5} />
      </div>
      <div className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-black text-white">{balance.toLocaleString()}</span>
        <span className="text-[8px] font-bold text-yellow-500/80 uppercase tracking-tighter">${usdtValue} USDT</span>
      </div>
    </button>
  );
};