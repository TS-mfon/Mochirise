"use client";

import React, { useState, useRef } from "react";
import { Upload, ImageIcon, Wand2, Loader2, Download, RefreshCw, ExternalLink, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Mochirizer() {
  const [image, setImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResultImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const base64Data = image.split(",")[1];
      const mimeType = image.split(";")[0].split(":")[1];
      const response = await fetch("/api/mochirise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Data, prompt: prompt, mimeType: mimeType }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to initiate Mochi protocol.");
      setResultImage(data.image);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResultImage(null);
    setPrompt("");
    setError(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-12 items-stretch">
        
        {/* Input Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 space-y-8"
        >
          <div className="bg-white/5 backdrop-blur-3xl rounded-[3rem] p-10 border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black tracking-tight flex items-center gap-3 text-white">
                <span className="w-2 h-8 bg-mochi-magenta rounded-full shadow-[0_0_15px_rgba(255,0,255,0.5)]" />
                SUBJECT_ORIGIN
              </h2>
            </div>

            <motion.div 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => fileInputRef.current?.click()} 
              className={cn(
                "relative aspect-square lg:aspect-[4/3] rounded-[2.5rem] border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden mb-8 shadow-inner", 
                image ? "border-mochi-blue bg-white/10 shadow-[0_0_30px_rgba(0,255,255,0.1)]" : "border-white/10 bg-black/20 hover:bg-white/5 hover:border-mochi-magenta/30"
              )}
            >
              {image ? (
                <img src={image} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-white/20 p-8 text-center">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center shadow-lg mb-6 border border-white/10">
                    <Upload size={32} className="text-mochi-magenta" />
                  </div>
                  <p className="font-black text-white text-lg uppercase">Drop Image</p>
                  <p className="text-sm font-semibold opacity-40 uppercase tracking-widest">Protocol Start</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
            </motion.div>

            <div className="space-y-4">
              <div className="flex items-center justify-between px-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                <span>DNA OVERRIDE</span>
                <span className="text-mochi-magenta/40">Optional</span>
              </div>
              <div className="relative group">
                <textarea 
                  value={prompt} 
                  onChange={(e) => setPrompt(e.target.value)} 
                  placeholder="Inject custom traits: e.g. Cyberpunk armor, glowing visor..." 
                  className="w-full p-6 rounded-[2rem] bg-black/30 border border-white/10 focus:border-mochi-magenta focus:bg-black/50 outline-none transition-all min-h-[140px] text-white font-bold placeholder:text-white/20 shadow-inner" 
                />
                <Wand2 className="absolute bottom-6 right-6 text-mochi-magenta/30 group-focus-within:text-mochi-magenta transition-colors" size={24} />
              </div>
            </div>

            <motion.button 
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit} 
              disabled={!image || loading} 
              className={cn(
                "w-full mt-10 py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 transition-all", 
                image && !loading ? "bg-gradient-to-r from-mochi-magenta to-mochi-blue text-white shadow-[0_0_30px_rgba(255,0,255,0.3)] hover:shadow-[0_0_50px_rgba(255,0,255,0.5)]" : "bg-white/5 text-white/20 cursor-not-allowed shadow-none"
              )}
            >
              {loading ? <Loader2 className="animate-spin" /> : <Zap size={24} className="fill-current" />}
              {loading ? "INITIALIZING..." : "MOCHIRIZE"}
            </motion.button>
          </div>
        </motion.div>

        {/* Output Panel */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-[1.2] flex flex-col"
        >
          <div className="bg-black/60 backdrop-blur-3xl rounded-[3rem] p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] flex-grow flex flex-col relative overflow-hidden border border-white/5">
            <div className="flex items-center justify-between mb-8 relative z-10">
              <h2 className="text-2xl font-black tracking-tight flex items-center gap-3 text-white">
                <span className="w-2 h-8 bg-mochi-blue rounded-full shadow-[0_0_15px_rgba(0,255,255,0.5)]" />
                EVOLVED_OUTPUT
              </h2>
              <AnimatePresence>
                {resultImage && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex gap-3"
                  >
                    <button onClick={reset} className="p-4 bg-white/5 rounded-2xl text-white hover:bg-white/10 transition-colors border border-white/10" title="Start Over">
                      <RefreshCw size={24} />
                    </button>
                    <button onClick={() => window.open(resultImage, '_blank')} className="p-4 bg-mochi-blue rounded-2xl text-white hover:scale-105 transition-transform" title="Download">
                      <Download size={24} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex-grow rounded-[2.5rem] bg-black/40 border border-white/5 flex flex-col items-center justify-center p-8 relative overflow-hidden shadow-inner">
              <div className="absolute inset-0 bg-grid-pattern opacity-[0.05] pointer-events-none" />
              
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    key="loading" 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-8 relative z-10"
                  >
                    <div className="relative w-40 h-40 flex items-center justify-center">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-4 border-dashed border-mochi-blue/30 rounded-full"
                      />
                      <motion.img 
                        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        src="/mochi-refs/mochi1.png" 
                        className="w-24 h-24 object-contain relative z-10"
                      />
                    </div>
                    <div className="space-y-2 text-center text-mochi-blue">
                      <p className="font-black uppercase tracking-[0.3em] text-lg">RECODING MOLECULES</p>
                      <div className="flex gap-1 justify-center">
                        {[0, 1, 2].map(i => (
                          <motion.div 
                            key={i}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                            className="w-2 h-2 bg-mochi-blue rounded-full"
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : resultImage ? (
                  <motion.div 
                    key="result" 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    className="w-full h-full flex flex-col items-center justify-center relative z-10"
                  >
                    <div className="relative max-w-full max-h-full rounded-[2rem] overflow-hidden shadow-[0_0_80px_rgba(0,255,255,0.1)] border border-white/10 group bg-black/50">
                      <img src={resultImage} alt="Mochi Outcome" className="w-full h-full object-contain" />
                      <motion.div 
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]"
                      >
                        <a href={resultImage} target="_blank" className="p-6 bg-white rounded-full text-black shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-300">
                          <ExternalLink size={32} />
                        </a>
                      </motion.div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-white/10 relative z-10 flex flex-col items-center text-center">
                    <div className="w-40 h-40 bg-white/5 rounded-[4rem] flex items-center justify-center mb-8 border border-white/5 shadow-inner">
                      <img src="/mochi-refs/mochi1.png" className="w-24 h-24 object-contain opacity-20 grayscale scale-110" alt="Waiting" />
                    </div>
                    <p className="font-black text-sm uppercase tracking-[0.5em] text-white/20">Awaiting Target</p>
                  </div>
                )}
              </AnimatePresence>
              
              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute bottom-8 left-8 right-8 p-6 bg-red-500/10 text-red-400 rounded-2xl text-xs font-bold border border-red-500/20 backdrop-blur-3xl text-center uppercase tracking-widest"
                >
                  SYSTEM_FAILURE // {error}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
