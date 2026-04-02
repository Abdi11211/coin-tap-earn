import React from 'react';
import { motion } from 'framer-motion';
import { Zap, MousePointer2, Battery, Sparkles, MousePointer } from 'lucide-react';
import { toast } from 'sonner';

export const Boosts = ({ gameState }: { gameState: any }) => {
  const tapPowerCost = gameState.tapPower * 1000;
  const energyCost = (gameState.maxEnergy / 500) * 1500;
  const autoClickerCost = 50000;

  const buyTapPower = () => {
    if (gameState.upgradeTapPower(tapPowerCost)) {
      toast.success("Tap Power Upgraded!");
    } else {
      toast.error("Not enough coins!");
    }
  };

  const buyEnergy = () => {
    if (gameState.upgradeMaxEnergy(energyCost)) {
      toast.success("Energy Capacity Upgraded!");
    } else {
      toast.error("Not enough coins!");
    }
  };

  const buyAutoClicker = () => {
    if (gameState.unlockAutoClicker(autoClickerCost)) {
      toast.success("Auto-Clicker Unlocked!");
    } else {
      toast.error("Not enough coins!");
    }
  };

  return (
    <div className="p-4 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-0.5">
        <h1 className="text-xl font-black">Boosts</h1>
        <p className="text-xs text-neutral-400">Level up your earning potential</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {/* Auto Clicker */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`bg-gradient-to-br from-neutral-900 to-neutral-800 p-4 rounded-2xl border space-y-3 transition-colors ${
            gameState.autoClickerUnlocked ? 'border-yellow-500/30' : 'border-white/5'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              gameState.autoClickerUnlocked ? 'bg-yellow-500/20 text-yellow-500' : 'bg-neutral-700 text-neutral-400'
            }`}>
              <MousePointer size={16} />
            </div>
            <div>
              <h3 className="text-sm font-bold">Turbo Auto-Clicker</h3>
              <p className="text-[10px] text-neutral-400">Automatically taps 20x per second</p>
            </div>
          </div>
          <div className="flex justify-between items-center pt-1">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase text-neutral-500 font-bold tracking-wider">Status</span>
              <span className={`font-bold text-sm ${gameState.autoClickerUnlocked ? 'text-yellow-400' : 'text-neutral-500'}`}>
                {gameState.autoClickerUnlocked ? 'Unlocked' : 'Locked'}
              </span>
            </div>
            {!gameState.autoClickerUnlocked ? (
              <button 
                onClick={buyAutoClicker}
                className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-1.5 rounded-full font-black text-[11px] transition-colors shadow-[0_0_15px_rgba(234,179,8,0.15)]"
              >
                Buy {autoClickerCost.toLocaleString()} 🪙
              </button>
            ) : (
              <button 
                onClick={() => gameState.setAutoClickerActive(!gameState.autoClickerActive)}
                className={`px-4 py-1.5 rounded-full font-black text-[11px] transition-colors ${
                  gameState.autoClickerActive 
                  ? 'bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30' 
                  : 'bg-yellow-500 text-black hover:bg-yellow-400'
                }`}
              >
                {gameState.autoClickerActive ? 'Deactivate' : 'Activate'}
              </button>
            )}
          </div>
        </motion.div>

        {/* Tap Power */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-neutral-900 to-neutral-800 p-4 rounded-2xl border border-white/5 space-y-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
              <MousePointer2 size={16} />
            </div>
            <div>
              <h3 className="text-sm font-bold">Multitap</h3>
              <p className="text-[10px] text-neutral-400">Increase coins per tap</p>
            </div>
          </div>
          <div className="flex justify-between items-center pt-1">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase text-neutral-500 font-bold tracking-wider">Power</span>
              <span className="font-bold text-yellow-400 text-sm">+{gameState.tapPower}</span>
            </div>
            <button 
              onClick={buyTapPower}
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-1.5 rounded-full font-black text-[11px] transition-colors shadow-[0_0_15px_rgba(234,179,8,0.15)]"
            >
              Buy {tapPowerCost.toLocaleString()} 🪙
            </button>
          </div>
        </motion.div>

        {/* Energy Capacity */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-neutral-900 to-neutral-800 p-4 rounded-2xl border border-white/5 space-y-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
              <Battery size={16} />
            </div>
            <div>
              <h3 className="text-sm font-bold">Energy Cap</h3>
              <p className="text-[10px] text-neutral-400">Increase max energy</p>
            </div>
          </div>
          <div className="flex justify-between items-center pt-1">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase text-neutral-500 font-bold tracking-wider">Cap</span>
              <span className="font-bold text-blue-400 text-sm">{gameState.maxEnergy}</span>
            </div>
            <button 
              onClick={buyEnergy}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-full font-black text-[11px] transition-colors shadow-[0_0_15px_rgba(37,99,235,0.15)]"
            >
              Buy {energyCost.toLocaleString()} 🪙
            </button>
          </div>
        </motion.div>

        {/* Info card */}
        <div className="bg-neutral-900/30 border border-dashed border-neutral-800 rounded-2xl p-4 flex flex-col items-center text-center gap-1.5">
          <Sparkles className="text-yellow-500 w-6 h-6 mb-1" />
          <h4 className="font-bold text-xs">More Boosts Coming Soon</h4>
          <p className="text-[10px] text-neutral-500 px-2">Daily rewards and referral boosters are in development.</p>
        </div>
      </div>
    </div>
  );
};