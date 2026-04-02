import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Lightbulb, 
  Zap, 
  Target, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight,
  Info,
  Gift,
  AlertTriangle,
  Sparkles,
  MousePointer,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

interface SolutionCenterProps {
  isOpen: boolean;
  onClose: () => void;
  gameState: any;
  onNavigate: (screen: string) => void;
}

export const SolutionCenter = ({ isOpen, onClose, gameState, onNavigate }: SolutionCenterProps) => {
  const getSolutions = () => {
    const solutions = [];

    // Problem: Low Energy
    if (gameState.energy < gameState.maxEnergy * 0.1) {
      solutions.push({
        id: 'energy_low',
        problem: 'ENERGY DEPLETED',
        solution: 'Wait for regen or upgrade your capacity to tap longer.',
        icon: <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center border border-rose-500/30"><AlertTriangle className="text-rose-500 w-5 h-5" /></div>,
        action: 'Upgrade Cap',
        onAction: () => { onNavigate('boosts'); onClose(); },
        priority: 'high'
      });
    }

    // Problem: Auto-clicker unlocked but NOT ACTIVE
    if (gameState.autoClickerUnlocked && !gameState.autoClickerActive && gameState.energy > 100) {
        solutions.push({
          id: 'auto_inactive',
          problem: 'AUTO-CLICKER IDLE',
          solution: 'Automate your earnings while you have energy!',
          icon: <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center border border-yellow-500/30"><MousePointer className="text-yellow-500 w-5 h-5" /></div>,
          action: 'Activate Now',
          onAction: () => { 
            gameState.setAutoClickerActive(true); 
            toast.success("Auto-clicker activated!"); 
            onClose(); 
          },
          priority: 'high'
        });
    }

    // Problem: Can afford multitap (DIRECT UPGRADE)
    const tapPowerCost = gameState.tapPower * 1000;
    if (gameState.balance >= tapPowerCost) {
      solutions.push({
        id: 'upgrade_tap_direct',
        problem: 'INCREASE PROFITS',
        solution: `Buy Multitap Level ${gameState.tapPower + 1} for ${tapPowerCost.toLocaleString()} \ud83e\ude99`,
        icon: <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30"><TrendingUp className="text-emerald-500 w-5 h-5" /></div>,
        action: 'Buy Now',
        onAction: () => { 
          if (gameState.upgradeTapPower(tapPowerCost)) {
            toast.success(`Upgraded to Level ${gameState.tapPower + 1}!`);
          }
        },
        priority: 'medium'
      });
    }

    // Problem: Can afford energy upgrade (DIRECT UPGRADE)
    const energyCost = (gameState.maxEnergy / 500) * 1500;
    if (gameState.balance >= energyCost) {
      solutions.push({
        id: 'upgrade_energy_direct',
        problem: 'EXPAND CAPACITY',
        solution: `Increase Max Energy to ${gameState.maxEnergy + 500} for ${energyCost.toLocaleString()} \ud83e\ude99`,
        icon: <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30"><ShieldCheck className="text-blue-500 w-5 h-5" /></div>,
        action: 'Buy Now',
        onAction: () => { 
          if (gameState.upgradeMaxEnergy(energyCost)) {
            toast.success(`Max Energy expanded to ${gameState.maxEnergy + 500}!`);
          }
        },
        priority: 'medium'
      });
    }

    // Problem: Auto-clicker locked and affordable
    if (!gameState.autoClickerUnlocked && gameState.balance >= 50000) {
      solutions.push({
        id: 'unlock_auto_direct',
        problem: 'UNLEASH POWER',
        solution: 'Unlock 20 taps/sec automation for 50,000 \ud83e\ude99',
        icon: <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30"><Zap className="text-indigo-400 w-5 h-5" fill="currentColor" /></div>,
        action: 'Unlock Now',
        onAction: () => { 
          if (gameState.unlockAutoClicker(50000)) {
            toast.success("Turbo Auto-Clicker Unlocked!");
          }
        },
        priority: 'high'
      });
    }

    // Problem: Target Goal for withdrawal
    const MIN_WITHDRAWAL = 100000;
    if (gameState.balance < MIN_WITHDRAWAL) {
      solutions.push({
        id: 'withdraw_target',
        problem: 'WITHDRAWAL GOAL',
        solution: `Reach ${MIN_WITHDRAWAL.toLocaleString()} coins. Earn ${(MIN_WITHDRAWAL - gameState.balance).toLocaleString()} more.`,
        icon: <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center border border-white/5"><Target className="text-neutral-400 w-5 h-5" /></div>,
        action: 'Do Tasks',
        onAction: () => { onNavigate('tasks'); onClose(); },
        priority: 'low'
      });
    }

    // Always show Referral if nothing else
    if (solutions.length < 2) {
      solutions.push({
        id: 'referral_tip',
        problem: 'PASSIVE INCOME',
        solution: 'Get 20% of all coins earned by your friends!',
        icon: <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30"><Gift className="text-purple-400 w-5 h-5" /></div>,
        action: 'Refer',
        onAction: () => { onNavigate('tasks'); onClose(); },
        priority: 'low'
      });
    }

    return solutions;
  };

  const solutions = getSolutions();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative bg-[#0a0a0a] border-t border-white/10 rounded-t-[32px] max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-5 pb-4 flex justify-between items-center border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-900/40">
                  <Sparkles size={20} className="text-white" />
                </div>
                <div className="flex flex-col">
                  <h2 className="text-xl font-black tracking-tight text-white">Easy Solve Hub</h2>
                  <p className="text-[10px] text-indigo-400 uppercase font-black tracking-widest">Solving problems for you</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 border border-white/5 active:scale-90 transition-transform"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 overflow-y-auto pb-10 space-y-4">
              <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-2xl">
                 <div className="flex items-start gap-3">
                    <Info size={18} className="text-indigo-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-white">AI Strategy Recommendation</p>
                      <p className="text-[11px] text-indigo-200/60 leading-relaxed">
                        We've identified {solutions.length} ways to optimize your performance and solve current roadblocks.
                      </p>
                    </div>
                 </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <AnimatePresence mode="popLayout">
                  {solutions.map((sol, idx) => (
                    <motion.div 
                      key={sol.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`p-4 rounded-[20px] border flex items-center justify-between gap-4 ${
                        sol.priority === 'high' 
                        ? 'bg-neutral-900 border-indigo-500/30 shadow-[inset_0_0_20px_rgba(79,70,229,0.05)]' 
                        : 'bg-neutral-900/50 border-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="shrink-0">
                          {sol.icon}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-black text-white whitespace-nowrap">{sol.problem}</span>
                            {sol.priority === 'high' && (
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                            )}
                          </div>
                          <p className="text-[10px] text-neutral-500 font-bold leading-tight line-clamp-2">{sol.solution}</p>
                        </div>
                      </div>
                      
                      <button 
                        onClick={sol.onAction}
                        className={`h-9 px-4 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 whitespace-nowrap active:scale-95 transition-all ${
                          sol.priority === 'high'
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/30'
                          : 'bg-white text-black'
                        }`}
                      >
                        {sol.action}
                        <ArrowRight size={12} strokeWidth={3} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="pt-4 flex flex-col items-center justify-center gap-2 opacity-40">
                 <CheckCircle2 size={24} className="text-neutral-600" />
                 <p className="text-[9px] font-black text-neutral-600 uppercase tracking-widest">All systems operational</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};