import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { User, Ruler, Weight, Activity } from 'lucide-react';

const ProfileSetup = ({ user, onComplete }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    height: '',
    weight: '',
    age: '',
    activity_level: 'Moderate'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // ICMR 2024 Calculation: Weight * 0.83
    const rdaTarget = (parseFloat(formData.weight) * 0.83).toFixed(1);
    
    const { error } = await supabase.from('profiles').upsert({
      id: user.id,
      full_name: formData.full_name,
      height: parseFloat(formData.height),
      weight: parseFloat(formData.weight),
      age: parseInt(formData.age),
      activity_level: formData.activity_level,
      rda_protein_target: parseFloat(rdaTarget),
      updated_at: new Date()
    });

    if (error) {
      alert("Error saving profile: " + error.message);
    } else {
      onComplete();
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-healthcare-light flex items-center justify-center p-4">
      <div className="w-full max-w-md card-premium border border-gray-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-healthcare-teal/10 text-healthcare-teal rounded-full flex items-center justify-center mx-auto mb-4">
            <User size={32} />
          </div>
          <h2 className="text-2xl font-bold text-healthcare-blue">Welcome to Nutri-Voice</h2>
          <p className="text-gray-500 mt-2 text-sm italic">Let's set up your profile for clinical precision.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  required
                  placeholder="Arjun Sharma"
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-healthcare-blue focus:ring-2 focus:ring-healthcare-teal transition-all"
                  value={formData.full_name}
                  onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Height (cm)</label>
                <div className="relative">
                  <Ruler className="absolute left-4 top-3.5 text-gray-300" size={18} />
                  <input 
                    type="number" 
                    required
                    placeholder="175"
                    className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 text-healthcare-blue focus:ring-2 focus:ring-healthcare-teal transition-all"
                    value={formData.height}
                    onChange={(e) => setFormData({...formData, height: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Weight (kg)</label>
                <div className="relative">
                  <Weight className="absolute left-4 top-3.5 text-gray-300" size={18} />
                  <input 
                    type="number" 
                    required
                    placeholder="70"
                    className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 text-healthcare-blue focus:ring-2 focus:ring-healthcare-teal transition-all"
                    value={formData.weight}
                    onChange={(e) => setFormData({...formData, weight: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Activity Level</label>
              <div className="relative">
                <Activity className="absolute left-4 top-3.5 text-gray-300" size={18} />
                <select 
                  className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 text-healthcare-blue focus:ring-2 focus:ring-healthcare-teal appearance-none transition-all"
                  value={formData.activity_level}
                  onChange={(e) => setFormData({...formData, activity_level: e.target.value})}
                >
                  <option>Sedentary</option>
                  <option>Moderate</option>
                  <option>Active</option>
                  <option>Very Active</option>
                </select>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-4 text-lg mt-4 disabled:opacity-50"
          >
            {loading ? 'Calculating Targets...' : 'Establish Clinical Target'}
          </button>
          
          <p className="text-[10px] text-center text-gray-400 mt-6 leading-relaxed">
            Targets are calculated using ICMR-NIN 2024 guidelines (0.83g protein per kg of body weight).
          </p>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
