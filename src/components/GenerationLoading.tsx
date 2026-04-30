"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const loadingSteps = [
  "Analyzing facial features...",
  "Removing background...",
  "Selecting NBA superstar opponent...",
  "Applying dynamic sports lighting...",
  "Rendering sweat and motion blur...",
  "Finalizing hyper-realistic details..."
];

export default function GenerationLoading() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 1500); // Wait 1.5s between steps
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col items-center justify-center py-20">
      <div className="relative w-64 h-64 mb-12">
        {/* Outer glowing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-zinc-800 animate-[spin_4s_linear_infinite]"></div>
        
        {/* Inner fast ring */}
        <div className="absolute inset-4 rounded-full border-4 border-transparent border-t-primary border-b-accent animate-[spin_1.5s_ease-in-out_infinite]"></div>
        
        {/* Center content */}
        <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
          <Loader2 className="w-10 h-10 text-white animate-spin" />
          <span className="text-xl font-heading text-white">AI CRAFTING</span>
        </div>
      </div>

      <div className="h-12 flex items-center justify-center overflow-hidden">
        <motion.p
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-zinc-400 font-body text-lg text-center"
        >
          {loadingSteps[currentStep]}
        </motion.p>
      </div>

      <div className="w-64 h-1.5 bg-zinc-900 rounded-full mt-6 overflow-hidden">
        <motion.div 
          className="h-full bg-gradient-to-r from-primary to-accent"
          initial={{ width: "0%" }}
          animate={{ width: `${((currentStep + 1) / loadingSteps.length) * 100}%` }}
          transition={{ duration: 0.5 }}
        ></motion.div>
      </div>
    </div>
  );
}
