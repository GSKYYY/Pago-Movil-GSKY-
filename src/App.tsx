/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, Smartphone, Building2, Share2, Sparkles, Zap, Crown } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [progress, setProgress] = useState(0);

  const paymentData = {
    bank: "BANESCO",
    phone: "04129855266",
    id: "14866713",
    name: "Inversiones GSKY"
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white font-sans selection:bg-fuchsia-500/20 overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* 3D Background Elements */}
            <div className="absolute inset-0 perspective-[1000px]">
              <motion.div
                animate={{ 
                  rotateX: [0, 20, 0],
                  rotateY: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-fuchsia-500/20 rounded-full opacity-20"
              />
              <motion.div
                animate={{ 
                  rotateX: [0, -20, 0],
                  rotateY: [360, 0],
                  scale: [1.2, 1, 1.2]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-500/20 rounded-full opacity-20"
              />
            </div>

            {/* Central 3D Logo Animation */}
            <div className="relative perspective-[1000px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-fuchsia-600/20 to-blue-600/20 backdrop-blur-3xl border border-white/10 flex items-center justify-center shadow-[0_0_100px_rgba(192,38,211,0.3)]">
                  <motion.span 
                    animate={{ 
                      textShadow: [
                        "0 0 20px rgba(192,38,211,0.5)",
                        "0 0 40px rgba(192,38,211,0.8)",
                        "0 0 20px rgba(192,38,211,0.5)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl sm:text-8xl font-black italic text-white tracking-tighter"
                  >
                    GSKY
                  </motion.span>
                  
                  {/* Rotating Rings */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-t-fuchsia-500 border-r-transparent border-b-blue-500 border-l-transparent rounded-full"
                  />
                </div>
              </motion.div>

              {/* Particle Explosion Effect */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: 0, y: 0, opacity: 0 }}
                    animate={{ 
                      x: (Math.random() - 0.5) * 400,
                      y: (Math.random() - 0.5) * 400,
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: "easeOut"
                    }}
                    className="absolute top-1/2 left-1/2 w-1 h-1 bg-fuchsia-400 rounded-full blur-[1px]"
                  />
                ))}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-20 w-64 sm:w-80 relative">
              <div className="flex justify-between mb-2 px-1">
                <span className="text-[10px] uppercase tracking-[0.4em] text-fuchsia-400 font-black">Loading Assets</span>
                <span className="text-[10px] font-mono text-white/40">{Math.round(progress)}%</span>
              </div>
              <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-blue-500 via-fuchsia-500 to-purple-500"
                />
              </div>
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -bottom-6 left-0 w-full text-center text-[8px] uppercase tracking-[0.8em] text-white/20"
              >
                Inversiones GSKY
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Dynamic Animated Background Blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] bg-blue-600/20 blur-[120px] rounded-full opacity-50" 
        />
        <motion.div 
          animate={{
            x: [0, -80, 0],
            y: [0, 100, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] bg-purple-600/20 blur-[120px] rounded-full opacity-50" 
        />
        <motion.div 
          animate={{
            x: [0, 50, 0],
            y: [0, 50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-[30%] left-[20%] w-[60%] h-[60%] bg-fuchsia-600/20 blur-[100px] rounded-full opacity-50" 
        />
      </div>

      {/* Interactive Spotlight */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(192, 38, 211, 0.1), transparent 80%)`
        }}
      />

      <main className="relative z-10 max-w-xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-12 sm:pb-16 flex flex-col min-h-screen items-center justify-center">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-8 sm:mb-12 w-full"
        >
          <div className="relative inline-block">
            {/* Crown on Top */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 z-20"
            >
              <Crown className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 drop-shadow-[0_0_15px_rgba(192,38,211,0.7)]" />
            </motion.div>

            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 bg-gradient-to-tr from-fuchsia-500 via-purple-500 to-blue-500 rounded-full blur-2xl opacity-20"
            />
            
            {/* Main GSKY Logo - Unified Style */}
            <div className="relative w-44 h-18 sm:w-60 sm:h-24 rounded-2xl sm:rounded-[2.5rem] bg-white/5 backdrop-blur-3xl border border-white/10 flex items-center justify-center shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-transparent" />
              <div className="relative flex items-center">
                <span className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-fuchsia-200 to-fuchsia-500 italic leading-none drop-shadow-[0_0_15px_rgba(192,38,211,0.5)] tracking-tighter">GSKY</span>
              </div>
            </div>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl sm:text-4xl font-black tracking-tighter mt-4 sm:mt-6 mb-1 sm:mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-fuchsia-400 to-purple-400 bg-[length:200%_auto] animate-shimmer"
          >
            INVERSIONES
          </motion.h1>
          <div className="flex flex-col items-center gap-1">
            <p className="text-white/40 font-bold uppercase tracking-[0.3em] sm:tracking-[0.5em] text-[7px] sm:text-[9px]">
              Excellence in Transactions
            </p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-2 px-4 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20"
            >
              <span className="text-[10px] sm:text-[12px] font-black text-fuchsia-400 uppercase tracking-[0.4em]">Pago Móvil</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -8 }}
          className="relative w-full"
        >
          {/* Card Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/20 via-purple-500/20 to-blue-500/20 rounded-[2.5rem] sm:rounded-[3rem] blur-3xl opacity-30" />
          
          <div className="relative bg-[#0a0a0a]/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] sm:rounded-[3.5rem] p-6 sm:p-12 shadow-2xl overflow-hidden">
            {/* Glossy Overlay */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />

            <div className="mb-8 sm:mb-12 text-center border-b border-white/10 pb-8">
              <h2 className="text-3xl sm:text-5xl font-black italic tracking-tighter uppercase text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                Pago Móvil
              </h2>
            </div>

            <div className="flex justify-between items-center mb-8 sm:mb-16">
              <div className="flex items-center gap-3 sm:gap-5">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-fuchsia-500/10 to-blue-500/10 border border-white/10 flex items-center justify-center">
                  <Smartphone className="w-7 h-7 sm:w-10 sm:h-10 text-blue-400" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-white/50 uppercase tracking-[0.25em] block mb-1 sm:mb-1.5">Banco</span>
                  <span className="text-2xl sm:text-4xl font-black tracking-tight text-white italic">{paymentData.bank}</span>
                </div>
              </div>
              <Sparkles className="w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 animate-pulse" />
            </div>

            <div className="space-y-8 sm:space-y-12">
              {/* Phone Row */}
              <motion.div 
                whileHover={{ x: 10 }}
                className="relative group cursor-pointer"
                onClick={() => copyToClipboard(paymentData.phone, 'phone')}
              >
                <label className="text-[9px] sm:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.5em] text-blue-400 font-black mb-2 sm:mb-4 block">Número de Teléfono</label>
                <div className="flex items-center justify-between">
                  <span className="text-2xl sm:text-5xl font-mono font-bold tracking-tighter text-white group-hover:text-blue-300 transition-colors">
                    {paymentData.phone}
                  </span>
                  <AnimatePresence mode="wait">
                    {copiedField === 'phone' ? (
                      <motion.div
                        key="check"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="bg-blue-500/20 p-2 sm:p-2.5 rounded-full border border-blue-500/30"
                      >
                        <Check className="w-4 h-4 sm:w-6 sm:h-6 text-blue-400" />
                      </motion.div>
                    ) : (
                      <Copy className="w-5 h-5 sm:w-7 sm:h-7 text-white/10 group-hover:text-white/40 transition-colors" />
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* ID Row */}
              <motion.div 
                whileHover={{ x: 10 }}
                className="relative group cursor-pointer"
                onClick={() => copyToClipboard(paymentData.id, 'id')}
              >
                <label className="text-[9px] sm:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.5em] text-fuchsia-400 font-black mb-2 sm:mb-4 block">Cédula de Identidad</label>
                <div className="flex items-center justify-between">
                  <span className="text-2xl sm:text-5xl font-mono font-bold tracking-tighter text-white group-hover:text-fuchsia-300 transition-colors">
                    V-{paymentData.id}
                  </span>
                  <AnimatePresence mode="wait">
                    {copiedField === 'id' ? (
                      <motion.div
                        key="check"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="bg-fuchsia-500/20 p-2 sm:p-2.5 rounded-full border border-fuchsia-500/30"
                      >
                        <Check className="w-4 h-4 sm:w-6 sm:h-6 text-fuchsia-400" />
                      </motion.div>
                    ) : (
                      <Copy className="w-5 h-5 sm:w-7 sm:h-7 text-white/10 group-hover:text-white/40 transition-colors" />
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Decorative Chip */}
            <div className="mt-10 sm:mt-16 flex justify-between items-end">
              <div className="w-16 h-10 sm:w-20 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-400/20 to-purple-700/20 border border-white/10 relative overflow-hidden shadow-inner">
                <div className="absolute inset-0 grid grid-cols-3 gap-[1px] opacity-20">
                  {[...Array(9)].map((_, i) => <div key={i} className="border border-white/20" />)}
                </div>
              </div>
              <div className="text-[7px] sm:text-[9px] font-mono text-white/10 tracking-[0.3em] sm:tracking-[0.5em] uppercase">
                Premium Service
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Buttons */}
        <div className="mt-10 sm:mt-16 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => copyToClipboard(`${paymentData.bank} | ${paymentData.phone} | V-${paymentData.id}`, 'all')}
            className="flex items-center justify-center gap-3 sm:gap-4 py-4 sm:py-6 px-6 sm:px-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl sm:rounded-[2.5rem] font-bold text-sm sm:text-base tracking-wide transition-all"
          >
            {copiedField === 'all' ? <Check className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" /> : <Copy className="w-5 h-5 sm:w-6 sm:h-6 text-white/20" />}
            Copiar Datos
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 0 50px rgba(192, 38, 211, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-3 sm:gap-4 py-4 sm:py-6 px-6 sm:px-10 bg-gradient-to-r from-blue-600 via-fuchsia-500 to-purple-600 rounded-2xl sm:rounded-[2.5rem] font-black text-sm sm:text-base tracking-[0.1em] sm:tracking-[0.2em] uppercase shadow-2xl shadow-fuchsia-900/30 text-white"
          >
            <Share2 className="w-5 h-5 sm:w-6 sm:h-6" />
            Compartir
          </motion.button>
        </div>

        {/* Floating Particles */}
        <div className="mt-16 flex gap-3">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -15, 0],
                opacity: [0.1, 0.4, 0.1],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-emerald-500' : 'bg-blue-500'}`}
            />
          ))}
        </div>
      </main>
    </motion.div>
  )}
</AnimatePresence>

      <style>{`
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite linear;
        }
      `}</style>
    </div>
  );
}
