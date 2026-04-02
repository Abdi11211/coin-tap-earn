import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, CheckCircle2, ChevronRight, Globe, Play, Users } from 'lucide-react';
import { toast } from 'sonner';

const TASKS = [
  { id: 't1', title: 'Join Telegram', reward: 5000, icon: <MessageSquare className="w-4 h-4" />, color: 'bg-blue-500' },
  { id: 't2', title: 'Follow on X (Twitter)', reward: 2500, icon: <Globe className="w-4 h-4" />, color: 'bg-neutral-800' },
  { id: 't3', title: 'Subscribe YouTube', reward: 10000, icon: <Play className="w-4 h-4" />, color: 'bg-red-600' },
  { id: 't4', title: 'Invite 3 Friends', reward: 20000, icon: <Users className="w-4 h-4" />, color: 'bg-emerald-500' },
];

export const Tasks = ({ gameState }: { gameState: any }) => {
  const handleTask = (task: typeof TASKS[0]) => {
    // Check if task already completed (mock logic)
    const isDone = localStorage.getItem(`task_${task.id}`);
    if (isDone) {
      toast.info("Task already completed!");
      return;
    }

    toast.success(`Task completed! +${task.reward} coins`);
    gameState.completeTask(task.reward);
    localStorage.setItem(`task_${task.id}`, 'true');
  };

  return (
    <div className="p-4 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-0.5">
        <h1 className="text-xl font-black">Tasks</h1>
        <p className="text-xs text-neutral-400">Earn extra coins by completing missions</p>
      </div>

      <div className="space-y-2">
        {TASKS.map((task, idx) => {
          const isDone = localStorage.getItem(`task_${task.id}`);
          return (
            <motion.button
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => handleTask(task)}
              disabled={!!isDone}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all active:scale-[0.98] ${
                isDone 
                ? 'bg-neutral-900/40 border-neutral-800 opacity-60' 
                : 'bg-neutral-900 border-white/5 hover:border-white/20'
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${task.color} shadow-md shrink-0`}>
                {task.icon}
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-xs">{task.title}</h3>
                <span className="text-yellow-400 text-[10px] font-bold">+{task.reward.toLocaleString()} \ud83e\ude99</span>
              </div>
              {isDone ? (
                <CheckCircle2 className="text-emerald-500 w-4 h-4" />
              ) : (
                <ChevronRight className="text-neutral-600 w-4 h-4" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};