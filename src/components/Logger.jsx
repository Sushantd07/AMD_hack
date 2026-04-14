import React, { useState, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { X, Camera, Mic, Send, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Logger = ({ onClose, userId }) => {
  const [step, setStep] = useState('capture'); // capture, processing, result
  const [image, setImage] = useState(null);
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef(null);

  const toggleRecording = () => {
    if (isRecording) return; // Handle stopping natively by letting it timeout or adding stop logic if needed
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice logging isn't supported in your browser. Arre boss, please type instead!");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    
    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event) => {
      const current = event.resultIndex;
      const transcriptStr = event.results[current][0].transcript;
      setTranscript(transcriptStr);
    };
    recognition.onend = () => setIsRecording(false);
    recognition.onerror = () => setIsRecording(false);
    recognition.start();
  };

  const speakResult = (vibe_check) => {
    const text = `Arre Boss, ${vibe_check === 'healthy' ? 'very nice choice! This will help you hit your protein target today.' : 'vibe is a bit off today. Try to balance this with Sprouts or Egg Bhurji for dinner!'}`;
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const indianVoice = voices.find(v => v.lang.includes('IN') || v.name.includes('India'));
    if (indianVoice) utterance.voice = indianVoice;
    window.speechSynthesis.speak(utterance);
  };

  const handleCapture = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const processMeal = async () => {
    setLoading(true);
    setStep('processing');

    try {
      // Logic for Gemini Multimodal Analysis
      // We will call Gemini API with the image and transcript
      // For this demo, we simulate the AI extraction based on the Vibe Coding Plan
      
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: `Analyze this food image and the following voice description: "${transcript}". Identify the food items, estimate portion sizes, and return ONLY a JSON object with: { "food_name": text, "protein_g": number, "calories": number, "carbs_g": number, "fats_g": number, "vibe_check": "healthy" | "unhealthy" }. Focus on Mumbai street food context if applicable.` },
              { inline_data: { mime_type: "image/jpeg", data: image.split(',')[1] } }
            ]
          }]
        })
      });

      const data = await response.json();
      const textResponse = data.candidates[0].content.parts[0].text;
      
      // Extract JSON from response
      const jsonStr = textResponse.match(/\{.*\}/s)[0];
      const nutrition = JSON.parse(jsonStr);

      // Save to Supabase
      const { error } = await supabase.from('meal_logs').insert({
        user_id: userId,
        food_name: nutrition.food_name,
        image_url: image, // In production, upload to Supabase Storage first
        voice_transcript: transcript,
        protein_g: nutrition.protein_g,
        calories: nutrition.calories,
        carbs_g: nutrition.carbs_g,
        vibe_check: nutrition.vibe_check,
        created_at: new Date()
      });

      if (error) throw error;
      
      setResult(nutrition);
      setStep('result');
      
      // Trigger the AI Concierge TTS
      speakResult(nutrition.vibe_check);
    } catch (error) {
      console.error(error);
      alert("Arre Boss, AI got confused! Try again. " + error.message);
      setStep('capture');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-healthcare-blue/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-healthcare-blue z-10 p-2 hover:bg-gray-100 rounded-full">
          <X size={24} />
        </button>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === 'capture' && (
              <motion.div key="capture" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-healthcare-blue">Log Your Vibe</h3>
                  <p className="text-gray-500 text-sm mt-1">Snapshot and Voice Note — zero friction.</p>
                </div>

                {/* Camera Area */}
                <div 
                  onClick={() => fileInputRef.current.click()}
                  className="w-full aspect-video rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-healthcare-teal transition-all overflow-hidden relative"
                >
                  {image ? (
                    <img src={image} className="w-full h-full object-cover" alt="Captured meal" />
                  ) : (
                    <>
                      <Camera size={48} className="text-gray-300 mb-2" />
                      <p className="text-sm font-medium text-gray-400">Tap to snap your plate</p>
                    </>
                  )}
                  <input type="file" accept="image/*" capture="environment" ref={fileInputRef} className="hidden" onChange={handleCapture} />
                </div>

                {/* Voice Area */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Voice Context</label>
                  <div className="flex gap-3">
                    <input 
                      className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-3 text-healthcare-blue focus:ring-2 focus:ring-healthcare-teal"
                      placeholder="e.g., 'Just had some Misal Pav near Dadar...'"
                      value={transcript}
                      onChange={(e) => setTranscript(e.target.value)}
                    />
                    <button 
                      onClick={toggleRecording}
                      className={`p-3 rounded-xl shadow-lg transition-all ${isRecording ? 'bg-red-500 animate-pulse text-white' : 'bg-healthcare-teal text-white hover:shadow-healthcare-teal/30'}`}
                    >
                      <Mic size={24} />
                    </button>
                  </div>
                </div>

                <button 
                  onClick={processMeal}
                  disabled={!image || !transcript}
                  className="w-full btn-primary py-4 text-lg mt-4 disabled:opacity-50 disabled:grayscale"
                >
                  <Send size={20} className="inline mr-2" />
                  Ask "Arre Boss" to Analyze
                </button>
              </motion.div>
            )}

            {step === 'processing' && (
              <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-16 text-center space-y-6">
                <div className="relative mx-auto w-32 h-32">
                   <Loader2 size={128} className="text-healthcare-teal animate-spin opacity-20" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex gap-1 justify-center">
                        <div className="wave-bar" style={{ animationDelay: '0s' }}></div>
                        <div className="wave-bar" style={{ animationDelay: '0.2s' }}></div>
                        <div className="wave-bar" style={{ animationDelay: '0.4s' }}></div>
                        <div className="wave-bar" style={{ animationDelay: '0.6s' }}></div>
                      </div>
                   </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-healthcare-blue tracking-tight">AI is Analyzing your Meal</h3>
                  <p className="text-gray-500 mt-2 italic">Arre Boss... estimating protein levels with clinical precision.</p>
                </div>
              </motion.div>
            )}

            {step === 'result' && result && (
              <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="text-center">
                  <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                    result.vibe_check === 'healthy' ? 'bg-green-100 text-green-600' : 'bg-healthcare-accent/10 text-healthcare-accent'
                  }`}>
                    {result.vibe_check === 'healthy' ? '✓' : '!'}
                  </div>
                  <h3 className="text-2xl font-bold text-healthcare-blue">Analysis Complete!</h3>
                  <p className="text-gray-500 uppercase text-xs tracking-widest font-bold mt-1">"{result.food_name}"</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-healthcare-teal/5 rounded-xl border border-healthcare-teal/10">
                    <p className="text-xs text-healthcare-teal font-bold uppercase">Protein</p>
                    <p className="text-2xl font-black text-healthcare-blue">{result?.protein_g}g</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-400 font-bold uppercase">Calories</p>
                    <p className="text-2xl font-black text-healthcare-blue">{result?.calories}</p>
                  </div>
                </div>

                <div className="p-4 bg-healthcare-blue text-white rounded-xl">
                  <p className="text-sm italic">"Arre Boss, {result?.vibe_check === 'healthy' ? 'nice choice! This will help you hit your target today.' : 'vibe is a bit off today. Try to balance this with Sprouts or Egg Bhurji for dinner!'}"</p>
                </div>

                <button 
                  onClick={onClose}
                  className="w-full btn-primary py-4 text-lg"
                >
                  Back to Mission Control
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Logger;
