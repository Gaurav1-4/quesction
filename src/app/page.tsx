'use client';

import { useState } from 'react';
import { experimental_useObject as useObject } from '@ai-sdk/react';
import InputSection from '@/components/ui/InputSection';
import SolutionDisplay from '@/components/ui/SolutionDisplay';
import { SolutionSchema, SolutionResponse } from '@/ai/types';
import { useAppStore } from '@/store/useAppStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const saveSession = useAppStore(state => state.saveSession);
  
  // Track if we have started a session
  const [hasStarted, setHasStarted] = useState(false);

  const { object, submit, isLoading, error } = useObject({
    api: '/api/solve',
    schema: SolutionSchema,
    onFinish: (result) => {
      // Save to local storage when done
      if (result.object) {
        saveSession({
          id: Date.now().toString(),
          timestamp: Date.now(),
          questionText: "User Question", // In a real app, store the actual text used
          solution: result.object as SolutionResponse,
        });
      }
    }
  });

  const handleSubmit = (text: string, imageBase64?: string) => {
    setHasStarted(true);
    submit({
      questionText: text,
      questionImageBase64: imageBase64
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-blue-500/30">
      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12 flex flex-col items-center">
        
        <AnimatePresence>
          {!hasStarted && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                Question<span className="text-blue-600">AI</span>
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
                Your personal AI teacher. Upload a math problem, science question, or paste text to get a step-by-step explanation.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={`w-full transition-all duration-500 ease-in-out ${hasStarted ? 'mb-8' : 'mb-12'}`}>
          <InputSection onSubmit={handleSubmit} isLoading={isLoading} />
        </div>

        {error && (
          <div className="w-full max-w-2xl p-4 mb-8 bg-red-50 text-red-600 rounded-2xl border border-red-200">
            Error: {error.message}
          </div>
        )}

        <div className="w-full">
          <SolutionDisplay solution={(object as any) || {}} isLoading={isLoading} />
        </div>

      </main>
    </div>
  );
}
