import React from 'react';
import { WellnessGoal } from '../types';

interface GoalCardProps {
  goal: WellnessGoal;
  onLogProgress: (id: string, amount: number) => void;
}

export const GoalCard: React.FC<GoalCardProps> = ({ goal, onLogProgress }) => {
  const percentage = Math.min(100, Math.round((goal.current / goal.target) * 100));
  
  let icon = '⚡';
  let colorClass = 'bg-amber-500';
  
  switch(goal.type) {
    case 'STEPS':
      icon = '👣';
      colorClass = 'bg-emerald-500';
      break;
    case 'ACTIVE_TIME':
      icon = '⏱️';
      colorClass = 'bg-rose-500';
      break;
    case 'SLEEP':
      icon = '🌙';
      colorClass = 'bg-indigo-500';
      break;
    case 'WATER':
      icon = '💧';
      colorClass = 'bg-blue-500';
      break;
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{icon}</div>
          <h3 className="font-semibold text-gray-700 capitalize">{goal.type.replace('_', ' ')}</h3>
        </div>
        <span className="text-xs font-medium text-gray-400">Today</span>
      </div>

      <div className="mb-2 flex items-end justify-between">
        <div>
          <span className="text-3xl font-bold text-gray-800">{goal.current}</span>
          <span className="text-sm text-gray-500 ml-1">/ {goal.target} {goal.unit}</span>
        </div>
        <button 
          onClick={() => onLogProgress(goal.id, 1)} 
          className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded text-gray-600"
        >
          + Log
        </button>
      </div>

      <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colorClass} transition-all duration-500 ease-out`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="text-right text-xs font-bold text-gray-500 mt-1">{percentage}%</p>
    </div>
  );
};