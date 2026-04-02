import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Send, ArrowDownToLine, History, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export const WalletScreen = ({ gameState }: { gameState: any }) => {
  const [address, setAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const MIN_WITHDRAWAL = 100000;
  const exchangeRate = 0.00001; // 1 coin = 0.00001 USDT

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (gameState.balance < MIN_WITHDRAWAL) {
      toast.error(`Minimum withdrawal is ${MIN_WITHDRAWAL.toLocaleString()} coins`);
      return;
    }

    if (!address.startsWith('0x') || address.length < 42) {
      toast.error("Please enter a valid wallet address");
      return;
    }

    const withdrawAmount = parseInt(amount);
    if (isNaN(withdrawAmount) || withdrawAmount < MIN_WITHDRAWAL) {
       toast.error(`Amount must be at least ${MIN_WITHDRAWAL.toLocaleString()}`);
       return;
    }

    if (withdrawAmount > gameState.balance) {
      toast.error("Insufficient balance");
      return;
    }

    setIsWithdrawing(true);
    
    // Simulate network delay
    setTimeout(() => {
      gameState.setBalance((prev: number) => prev - withdrawAmount);
      toast.success("Withdrawal request submitted! Processing can take up to 24h.");
      setIsWithdrawing(false);
      setAmount('');
    }, 2000);
  };

  return (
    <div className="p-4 space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-0.5">
        <h1 className="text-xl font-black">Wallet</h1>
        <p className="text-xs text-neutral-400">Convert your coins to real crypto</p>
      </div>

      {/* Balance Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-yellow-500 to-amber-600 rounded-2xl p-5 text-black shadow-xl shadow-yellow-500/10">
        <div className="absolute top-0 right-0 p-3 opacity-20">
          <Wallet size={60} strokeWidth={1} />
        </div>
        <div className="relative z-10 space-y-0.5">
          <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Total Estimated Value</span>
          <h2 className="text-2xl font-black tracking-tight">
            ${(gameState.balance * exchangeRate).toFixed(2)} <span className="text-xs font-bold opacity-70">USDT</span>
          </h2>
          <p className="text-[10px] font-bold pt-1 opacity-80">{gameState.balance.toLocaleString()} Total Coins</p>
        </div>
      </div>

      {/* Withdraw Form */}
      <div className="bg-neutral-900 border border-white/5 rounded-2xl p-4 space-y-4">
        <div className="flex items-center gap-2 text-yellow-500">
          <ArrowDownToLine size={16} />
          <h3 className="text-sm font-bold">Withdraw Coins</h3>
        </div>

        <form onSubmit={handleWithdraw} className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-[9px] font-black uppercase tracking-wider text-neutral-500 ml-1">Wallet Address (ERC-20/BEP-20)</label>
            <input 
              type="text" 
              placeholder="0x..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-yellow-500/50 transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-black uppercase tracking-wider text-neutral-500 ml-1">Amount to withdraw</label>
            <div className="relative">
              <input 
                type="number" 
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-yellow-500/50 transition-colors"
              />
              <button 
                type="button"
                onClick={() => setAmount(gameState.balance.toString())}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[9px] font-bold bg-neutral-800 hover:bg-neutral-700 px-2 py-1 rounded-md transition-colors"
              >
                MAX
              </button>
            </div>
          </div>

          <div className="flex items-start gap-2 bg-yellow-500/5 border border-yellow-500/10 p-2 rounded-lg">
             <AlertCircle className="w-3.5 h-3.5 text-yellow-500 mt-0.5 shrink-0" />
             <p className="text-[9px] text-yellow-500/80 leading-tight">
               Minimum withdrawal is 100,000 coins. A 5% platform fee applies.
             </p>
          </div>

          <button 
            type="submit"
            disabled={isWithdrawing}
            className="w-full bg-white text-black py-2.5 rounded-xl font-black text-xs flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors disabled:opacity-50"
          >
            {isWithdrawing ? (
              <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <Send size={14} />
                Confirm Withdrawal
              </>
            )}
          </button>
        </form>
      </div>

      {/* History Placeholder */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-neutral-400">
            <History size={14} />
            <h3 className="text-[10px] font-bold uppercase tracking-wider">Recent Activity</h3>
          </div>
        </div>
        <div className="bg-neutral-900/50 border border-dashed border-neutral-800 rounded-xl p-6 flex flex-col items-center justify-center text-center opacity-40">
           <p className="text-[10px] font-medium">No recent transactions found</p>
        </div>
      </div>
    </div>
  );
};