import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { MetricCard, MealLogCard } from './components/Dashboard/Cards';
import Logger from './components/Logger';
import ProfileSetup from './components/ProfileSetup';
import { supabase } from './lib/supabase';
import { Plus, Calculator } from 'lucide-react';

function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [mealLogs, setMealLogs] = useState([]);
  const [isLogging, setIsLogging] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simplified: Always use a demo user for quick prototype
    const demoUser = { id: '00000000-0000-0000-0000-000000000000', email: 'demo@mumbai.ai' };
    setUser(demoUser);
    fetchProfile(demoUser.id);
    fetchLogs(demoUser.id);
  }, []);

  const fetchProfile = async (userId) => {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
    setProfile(data);
    setLoading(false);
  };

  const fetchLogs = async (userId) => {
    const { data } = await supabase.from('meal_logs').select('*').eq('user_id', userId).order('created_at', { ascending: false });
    setMealLogs(data || []);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-healthcare-light">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-healthcare-teal"></div>
    </div>
  );

  // If no user yet
  if (!user) return (
    <div className="min-h-screen flex items-center justify-center bg-healthcare-light">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-healthcare-teal"></div>
    </div>
  );

  // If no profile, show setup
  if (!profile) return <ProfileSetup user={user} onComplete={() => fetchProfile(user.id)} />;

  return (
    <Layout>
      <div className="flex flex-col space-y-8">
        {/* Hero Section */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-healthcare-blue tracking-tight">Mission Control</h2>
            <p className="text-gray-500 mt-1">Namaste, {profile?.full_name || 'Mumbai Health Enthusiast'}</p>
          </div>
          <button 
            onClick={() => setIsLogging(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Log Meal</span>
          </button>
        </div>

        {/* Vital Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard 
            label="Protein" 
            current={mealLogs.reduce((acc, log) => acc + (log.protein_g || 0), 0)} 
            target={profile?.rda_protein_target || 60} 
            unit="g"
            colorClass="bg-healthcare-teal" 
          />
          <MetricCard 
            label="Calories" 
            current={mealLogs.reduce((acc, log) => acc + (log.calories || 0), 0)} 
            target={2000} 
            unit="kcal"
            colorClass="bg-blue-500" 
          />
          <MetricCard 
            label="Carbs" 
            current={mealLogs.reduce((acc, log) => acc + (log.carbs_g || 0), 0)} 
            target={250} 
            unit="g"
            colorClass="bg-healthcare-accent" 
          />
          <MetricCard 
            label="Fats" 
            current={mealLogs.reduce((acc, log) => acc + (log.fats_g || 0), 0)} 
            target={70} 
            unit="g"
            colorClass="bg-gray-400" 
          />
        </div>

        {/* Protein Deficit Deep Dive */}
        <div className="card-premium bg-healthcare-blue text-white overflow-hidden relative">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Calculator size={20} className="text-healthcare-teal" />
                <h3 className="text-xl font-bold">Smart Protein Calculator</h3>
              </div>
              <div className="bg-[#051A2E] p-4 rounded-xl font-mono text-sm space-y-3 border border-white/10 shadow-inner">
                <div className="text-gray-400">{'User Weight: '}<span className="text-white">{profile?.weight} kg</span></div>
                <div className="text-gray-400">{'Daily Target = '}<span className="text-white">{profile?.weight} × 0.83 = {profile?.rda_protein_target} g</span></div>
                <div className="text-gray-400">{'Total Consumed Today = '}<span className="text-white">{mealLogs.reduce((acc, log) => acc + (log.protein_g || 0), 0).toFixed(1)} g</span></div>
                <div className="pt-2 mt-2 border-t border-white/10 text-healthcare-teal font-bold">
                  {'Remaining Deficit = '}{profile?.rda_protein_target} - {mealLogs.reduce((acc, log) => acc + (log.protein_g || 0), 0).toFixed(1)} = <span className="text-white text-lg">{Math.max(0, (profile?.rda_protein_target || 0) - mealLogs.reduce((acc, log) => acc + (log.protein_g || 0), 0)).toFixed(1)} g</span>
                </div>
              </div>
            </div>
            <div className="text-center md:text-right">
              <span className="text-4xl font-black text-healthcare-teal">
                -{Math.max(0, (profile?.rda_protein_target || 0) - mealLogs.reduce((acc, log) => acc + (log.protein_g || 0), 0)).toFixed(1)}g
              </span>
              <p className="text-xs uppercase tracking-widest text-blue-300 mt-1">Remaining Gap</p>
            </div>
          </div>
          {/* Decorative background shape */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-healthcare-teal/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        </div>

        {/* Daily Habit Log */}
        <div>
          <h3 className="text-xl font-bold text-healthcare-blue mb-4">Daily Habit Log</h3>
          <div className="card-premium divide-y divide-gray-100">
            {mealLogs.length > 0 ? (
              mealLogs.map(meal => <MealLogCard key={meal.id} meal={meal} />)
            ) : (
              <p className="py-10 text-center text-gray-400 italic">Arre Boss, start logging to see your meal vibe check here!</p>
            )}
          </div>
        </div>
      </div>

      {/* Overlays */}
      {isLogging && <Logger onClose={() => { setIsLogging(false); fetchLogs(user.id); }} userId={user.id} />}
    </Layout>
  );
}

export default App;
