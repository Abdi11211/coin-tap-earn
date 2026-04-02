import React, { useState, useEffect, useCallback } from 'react';
import { WalletScreen } from './components/screens/Wallet';
import { Boosts } from './components/screens/Boosts';
import { Tasks } from './components/screens/Tasks';
import { PromptPreviewTool } from './components/PromptPreviewTool';
import { CompactWallet } from './components/CompactWallet';
import { AutoClickerTool } from './components/AutoClickerTool';
import { SolutionCenter } from './components/SolutionCenter';
import { Home, Zap, ClipboardList, Wallet, Lightbulb, Sparkles } from 'lucide-react';
import { Toaster, toast } from 'sonner';

// Simple Game Screen
const HomeScreen = ({ gameState, onOpenSolutions }: { gameState: any, onOpenSolutions: () => void }) => {
  const isLowEnergy = gameState.energy < gameState.maxEnergy * 0.1;
  const canAffordUpgrade = gameState.balance >= gameState.tapPower * 1000;

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 space-y-6 pt-10">
      <div className="text-center space-y-1">
        <h1 className="text-4xl font-black text-yellow-500 tracking-tighter">{gameState.balance.toLocaleString()}</h1>
        <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Available Balance</p>
      </div>
      
      <div className="relative">
        <button 
          onClick={gameState.tap}
          className="w-56 h-56 rounded-full bg-gradient-to-b from-yellow-400 to-yellow-600 border-8 border-yellow-700/50 shadow-[0_0_50px_rgba(234,179,8,0.2)] active:scale-95 transition-transform flex items-center justify-center relative z-10"
        >
          <span className="text-7xl text-yellow-900 font-black">🪙</span>
        </button>
        {gameState.autoClickerActive && (
          <div className="absolute inset-0 -m-6 border-2 border-yellow-500/30 border-dashed rounded-full animate-[spin_10s_linear_infinite]" />
        )}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-neutral-900 px-4 py-1 rounded-full border border-white/10 text-[10px] font-black whitespace-nowrap z-20">
          +{gameState.tapPower} PER TAP
        </div>
        
        {/* AI Assistant Bubble */}
        {(isLowEnergy || canAffordUpgrade) && (
          <button 
            onClick={onOpenSolutions}
            className="absolute -top-4 -right-4 bg-indigo-600 p-3 rounded-2xl border border-white/20 shadow-[0_0_20px_rgba(79,70,229,0.4)] animate-bounce z-30 flex items-center gap-1.5"
          >
            <Sparkles size={16} fill="white" className="text-white" />
            <span className="text-[10px] font-black text-white pr-1">SOLVE</span>
          </button>
        )}
      </div>

      <div className="w-full max-w-xs space-y-4 pt-4">
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-black text-neutral-400 uppercase tracking-wider">
            <span>ENERGY LIMIT</span>
            <span className={isLowEnergy ? "text-rose-500 font-black" : "text-yellow-500"}>{gameState.energy} / {gameState.maxEnergy}</span>
          </div>
          <div className="w-full h-3 bg-neutral-900 rounded-full overflow-hidden border border-white/5 p-0.5">
            <div 
              className={`h-full bg-gradient-to-r rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(234,179,8,0.3)] ${
                isLowEnergy ? 'from-rose-500 to-rose-700' : 'from-yellow-400 to-amber-600'
              }`} 
              style={{ width: `${(gameState.energy / gameState.maxEnergy) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState('home');
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem('game_balance');
    return saved ? parseInt(saved) : 50000;
  });
  const [energy, setEnergy] = useState(1000);
  const [maxEnergy, setMaxEnergy] = useState(1000);
  const [tapPower, setTapPower] = useState(1);
  const [autoClickerUnlocked, setAutoClickerUnlocked] = useState(() => {
    return localStorage.getItem('autoclicker_unlocked') === 'true';
  });
  const [autoClickerActive, setAutoClickerActive] = useState(false);
  const [isSolutionCenterOpen, setIsSolutionCenterOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('game_balance', balance.toString());
  }, [balance]);

  useEffect(() => {
    localStorage.setItem('autoclicker_unlocked', autoClickerUnlocked.toString());
  }, [autoClickerUnlocked]);

  // Energy regeneration
  useEffect(() => {
    const timer = setInterval(() => {
      setEnergy(prev => Math.min(prev + 1, maxEnergy));
    }, 1000);
    return () => clearInterval(timer);
  }, [maxEnergy]);

  // Auto-clicker logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (autoClickerActive && energy > 0) {
      interval = setInterval(() => {
        setBalance(prev => prev + tapPower);
        setEnergy(prev => {
          if (prev <= 0) {
            setAutoClickerActive(false);
            toast.error("Energy depleted! Auto-clicker stopped.");
            return 0;
          }
          return prev - 1;
        });
      }, 50); // 20 clicks per second
    }
    return () => clearInterval(interval);
  }, [autoClickerActive, tapPower, energy]);

  const tap = useCallback(() => {
    if (energy > 0) {
      setBalance(prev => prev + tapPower);
      setEnergy(prev => prev - 1);
    } else {
      toast.error("Not enough energy!");
      setIsSolutionCenterOpen(true);
    }
  }, [energy, tapPower]);

  const gameState = {
    balance,
    setBalance,
    energy,
    maxEnergy,
    tapPower,
    autoClickerUnlocked,
    autoClickerActive,
    setAutoClickerActive,
    tap,
    upgradeTapPower: (cost: number) => {
      if (balance >= cost) {
        setBalance(prev => prev - cost);
        setTapPower(prev => prev + 1);
        return true;
      }
      return false;
    },
    upgradeMaxEnergy: (cost: number) => {
      if (balance >= cost) {
        setBalance(prev => prev - cost);
        setMaxEnergy(prev => prev + 500);
        setEnergy(prev => prev + 500);
        return true;
      }
      return false;
    },
    unlockAutoClicker: (cost: number) => {
      if (balance >= cost) {
        setBalance(prev => prev - cost);
        setAutoClickerUnlocked(true);
        return true;
      }
      return false;
    },
    completeTask: (reward: number) => {
      setBalance(prev => prev + reward);
    }
  };

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'tasks', icon: ClipboardList, label: 'Tasks' },
    { id: 'boosts', icon: Zap, label: 'Boosts' },
    { id: 'wallet', icon: Wallet, label: 'Wallet' },
  ];

  const hasSolution = energy < maxEnergy * 0.2 || balance >= tapPower * 1000 || (!autoClickerUnlocked && balance >= 50000) || (autoClickerUnlocked && !autoClickerActive && energy > 500);

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col">
      <main className="flex-1 overflow-y-auto pb-24">
        {/* Sticky Top Bar - Optimized for Easy Solve */}
        <div className="sticky top-0 z-50 bg-black/90 backdrop-blur-lg border-b border-white/5 p-3 px-4">
          <div className="flex items-center gap-3">
            <CompactWallet 
              balance={balance} 
              onClick={() => setActiveScreen('wallet')} 
            />
            
            <div className="flex-1 min-w-0">
              <PromptPreviewTool 
                gameState={gameState} 
                onClick={() => setIsSolutionCenterOpen(true)}
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button 
                onClick={() => setIsSolutionCenterOpen(true)}
                className={`w-9 h-9 rounded-2xl border flex items-center justify-center transition-all relative ${
                  hasSolution 
                  ? 'bg-indigo-600 border-indigo-400 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]' 
                  : 'bg-neutral-900 border-white/5 text-neutral-400'
                }`}
              >
                <Sparkles size={18} fill={hasSolution ? 'white' : 'none'} className={hasSolution ? "animate-pulse" : ""} />
                {hasSolution && (
                   <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-black animate-bounce" />
                )}
              </button>

              <AutoClickerTool 
                unlocked={autoClickerUnlocked}
                active={autoClickerActive}
                energy={energy}
                onToggle={() => setAutoClickerActive(!autoClickerActive)}
              />
            </div>
          </div>
        </div>

        <div className="relative h-full">
          {activeScreen === 'home' && <HomeScreen gameState={gameState} onOpenSolutions={() => setIsSolutionCenterOpen(true)} />}
          {activeScreen === 'tasks' && <Tasks gameState={gameState} />}
          {activeScreen === 'boosts' && <Boosts gameState={gameState} />}
          {activeScreen === 'wallet' && <WalletScreen gameState={gameState} />}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-neutral-900/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          {navItems.map((item) => {
            const isAffordableUpgrade = item.id === 'boosts' && (balance >= tapPower * 1000 || balance >= 1500);
            const canWithdraw = item.id === 'wallet' && balance >= 100000;
            const hasIndicator = isAffordableUpgrade || canWithdraw;

            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                className={`flex flex-col items-center gap-1.5 transition-all relative ${
                  activeScreen === item.id 
                  ? 'text-indigo-400 scale-110' 
                  : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                <item.icon size={18} strokeWidth={activeScreen === item.id ? 2.5 : 2} />
                <span className="text-[8px] font-black uppercase tracking-widest">{item.label}</span>
                {hasIndicator && activeScreen !== item.id && (
                   <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-500 rounded-full border-2 border-neutral-900" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      <SolutionCenter 
        isOpen={isSolutionCenterOpen} 
        onClose={() => setIsSolutionCenterOpen(false)}
        gameState={gameState}
        onNavigate={setActiveScreen}
      />

      <Toaster position="top-center" theme="dark" richColors />
    </div>
  );
}