"use client";

import { motion } from "framer-motion";
import { Trophy, Zap, Camera } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="w-full text-center relative pt-12 pb-8">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none -z-10"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-zinc-300 font-body mb-4">
          <Zap className="w-4 h-4 text-accent" />
          Powered by Gemini 3 Flash Image
        </div>
        
        <h1 className="text-5xl md:text-7xl font-heading text-white uppercase tracking-tight leading-tight">
          Step Onto The <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent italic">
            Biggest Stage
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 font-body max-w-2xl mx-auto">
          Upload your photo and let AI teleport you to the NBA courts. 
          Experience hyper-realistic basketball action alongside your favorite superstars.
        </p>

        <div className="flex justify-center gap-8 pt-8 text-zinc-500 font-body">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <Camera className="w-6 h-6 text-zinc-300" />
            </div>
            <span className="text-sm">Upload Photo</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <Zap className="w-6 h-6 text-zinc-300" />
            </div>
            <span className="text-sm">AI Magic</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <Trophy className="w-6 h-6 text-zinc-300" />
            </div>
            <span className="text-sm">MVP Moment</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
