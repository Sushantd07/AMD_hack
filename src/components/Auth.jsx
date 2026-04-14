import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Mail, Lock, Sparkles } from 'lucide-react';

const Auth = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    let result;
    if (isSignUp) {
      result = await supabase.auth.signUp({ email, password });
    } else {
      result = await supabase.auth.signInWithPassword({ email, password });
    }

    if (result.error) {
      alert(result.error.message);
    } else {
      if (isSignUp) alert("Check your email for confirmation!");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-healthcare-light flex items-center justify-center p-4">
      <div className="w-full max-w-md card-premium animate-fade-in">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-healthcare-teal/10 text-healthcare-teal rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles size={32} />
          </div>
          <h2 className="text-3xl font-bold text-healthcare-blue tracking-tight">Mumbai Nutri-Voice</h2>
          <p className="text-gray-500 mt-2 italic">Clinical precision meets Mumbai vibe.</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-gray-300" size={18} />
                <input 
                  type="email" 
                  required
                  className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 text-healthcare-blue focus:ring-2 focus:ring-healthcare-teal transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 text-gray-300" size={18} />
                <input 
                  type="password" 
                  required
                  className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 text-healthcare-blue focus:ring-2 focus:ring-healthcare-teal transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-4 text-lg disabled:opacity-50"
          >
            {loading ? 'Processing...' : (isSignUp ? 'Join the Movement' : 'Enter Mission Control')}
          </button>
          
          <p className="text-center text-sm text-gray-500">
            {isSignUp ? 'Already have an account?' : 'New to ICARE?'} 
            <button 
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="ml-2 text-healthcare-teal font-bold hover:underline"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Auth;
