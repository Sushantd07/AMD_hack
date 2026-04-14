import React from 'react';
import { motion } from 'framer-motion';

export const MetricCard = ({ label, current, target, unit, colorClass }) => {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className="card-premium">
      <div className="flex justify-between items-end mb-4">
        <div>
          <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">{label}</p>
          <h3 className="text-3xl font-bold mt-1 text-healthcare-blue">
            {current} <span className="text-lg font-normal text-gray-400">{unit}</span>
          </h3>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Target</p>
          <p className="text-sm font-semibold">{target}{unit}</p>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${colorClass}`}
        />
      </div>
      <p className="text-xs mt-2 text-gray-500 font-medium">{Math.floor(percentage)}% of daily target</p>
    </div>
  );
};

export const MealLogCard = ({ meal }) => {
  const isHealthy = meal.vibe_check === 'healthy';
  
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group">
      <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 relative">
        {meal.image_url ? (
          <img src={meal.image_url} alt={meal.food_name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            🥘
          </div>
        )}
        <div className={`absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] text-white ${
          isHealthy ? 'bg-green-500' : 'bg-healthcare-accent'
        }`}>
          {isHealthy ? '✓' : '!'}
        </div>
      </div>
      
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h4 className="font-semibold text-healthcare-blue group-hover:text-healthcare-teal transition-colors">{meal.food_name}</h4>
          <span className="text-xs text-gray-400">{new Date(meal.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <p className="text-xs text-gray-500 mt-1 italic">"{meal.voice_transcript}"</p>
        <div className="flex gap-3 mt-2">
          <span className="text-xs font-bold text-healthcare-teal">{meal.protein_g}g Protein</span>
          <span className="text-xs text-gray-400">{meal.calories} kcal</span>
        </div>
      </div>
    </div>
  );
};
