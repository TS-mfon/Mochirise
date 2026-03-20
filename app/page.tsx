"use client";

import Mochirizer from "@/components/Mochirizer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-black relative overflow-hidden selection:bg-mochi-magenta/20 text-white">
      {/* Immersive Video Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 blur-lg scale-110"
        >
          <source src="/mochi-refs/2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/20 to-black" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.05]" />
        
        {/* Floating Decorative Elements */}
        <motion.img 
          initial={{ opacity: 0, x: -100, y: 100 }}
          animate={{ opacity: 0.1, x: 0, y: 0 }}
          transition={{ duration: 2, delay: 0.5 }}
          src="/mochi-refs/mochi1.png" 
          className="absolute top-1/4 -left-20 w-64 h-64 object-contain blur-sm grayscale brightness-50 rotate-12"
        />
        <motion.img 
          initial={{ opacity: 0, x: 100, y: -100 }}
          animate={{ opacity: 0.1, x: 0, y: 0 }}
          transition={{ duration: 2, delay: 0.8 }}
          src="/mochi-refs/mochi2.png" 
          className="absolute bottom-1/4 -right-20 w-80 h-80 object-contain blur-sm grayscale brightness-50 -rotate-12"
        />
      </div>

      {/* Simplified Header */}
      <nav className="relative z-10 p-10 flex justify-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 group cursor-pointer"
        >
          <div className="w-14 h-14 bg-white/5 backdrop-blur-2xl rounded-2xl flex items-center justify-center shadow-2xl border border-white/10 group-hover:border-mochi-magenta/50 transition-colors">
            <img src="/mochi-refs/mochi1.png" alt="Mochi" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
          </div>
          <span className="font-black text-4xl tracking-tighter">
            MOCHI<span className="text-mochi-magenta italic">STUDIO</span>
          </span>
        </motion.div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 pt-8 pb-16 px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="max-w-2xl mx-auto mb-16 relative group"
        >
          <div className="absolute -inset-4 bg-mochi-cyan/20 rounded-[3.5rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <div className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,255,255,0.15)] aspect-video bg-black/60 backdrop-blur-xl">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover scale-105"
            >
              <source src="/mochi-refs/2.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-8xl md:text-[12rem] font-black mb-6 tracking-tighter leading-none"
        >
          MOCHI<span className="text-transparent bg-clip-text bg-gradient-to-r from-mochi-magenta to-mochi-blue animate-pulse">RIZE</span>
        </motion.h1>
        
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: 96 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-1 bg-gradient-to-r from-mochi-magenta to-mochi-blue mx-auto rounded-full mb-12 shadow-[0_0_30px_rgba(0,255,255,0.6)]" 
        />
      </div>

      {/* Main App Interface */}
      <div className="relative z-10 pb-40">
        <Mochirizer />
      </div>
    </main>
  );
}
