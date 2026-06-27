'use client';

import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { SolutionResponse } from '@/ai/types';
import { BookOpen, AlertTriangle, Lightbulb, TrendingUp, RefreshCw, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface SolutionDisplayProps {
  solution: Partial<SolutionResponse>;
  isLoading?: boolean;
}

export default function SolutionDisplay({ solution, isLoading }: SolutionDisplayProps) {
  if (!solution || Object.keys(solution).length === 0) {
    return null;
  }

  const MarkdownRenderer = ({ content }: { content?: string }) => {
    if (!content) return null;
    return (
      <div className="prose dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-800">
        <ReactMarkdown
          remarkPlugins={[remarkMath]}
          rehypePlugins={[rehypeKatex]}
        >
          {content}
        </ReactMarkdown>
      </div>
    );
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-3xl mx-auto flex flex-col gap-6 p-4 md:p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800"
    >
      {/* Final Answer */}
      {solution.finalAnswer && (
        <motion.div variants={itemVariants} className="p-6 bg-green-50 dark:bg-green-900/20 rounded-2xl border border-green-200 dark:border-green-800/50">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-semibold mb-3">
            <CheckCircle2 size={20} />
            <h3>Final Answer</h3>
          </div>
          <div className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
            <MarkdownRenderer content={solution.finalAnswer} />
          </div>
        </motion.div>
      )}

      {/* Step by Step Solution */}
      {solution.stepByStepSolution && solution.stepByStepSolution.length > 0 && (
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-lg border-b border-zinc-200 dark:border-zinc-700 pb-2">
            <BookOpen size={20} />
            <h3>Step-by-Step Solution</h3>
          </div>
          <div className="space-y-4">
            {solution.stepByStepSolution.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1 pt-1 text-zinc-700 dark:text-zinc-300">
                  <MarkdownRenderer content={step} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Why This Method Works */}
      {solution.whyThisMethodWorks && (
        <motion.div variants={itemVariants} className="p-5 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-200 dark:border-amber-800/50">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-500 font-semibold mb-2">
            <Lightbulb size={20} />
            <h3>Concept & Logic</h3>
          </div>
          <div className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
            <MarkdownRenderer content={solution.whyThisMethodWorks} />
          </div>
        </motion.div>
      )}

      {/* Grid for Smaller Meta Info */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Common Mistakes */}
        {solution.commonMistakes && solution.commonMistakes.length > 0 && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-2xl border border-red-200 dark:border-red-800/50">
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-semibold mb-3">
              <AlertTriangle size={18} />
              <h4>Common Mistakes</h4>
            </div>
            <ul className="list-disc list-inside text-sm text-zinc-700 dark:text-zinc-300 space-y-1">
              {solution.commonMistakes.map((mistake, i) => (
                <li key={i}>{mistake}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Key Concepts & Formulae */}
        <div className="space-y-4">
          {solution.importantFormulae && solution.importantFormulae.length > 0 && (
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-2xl border border-purple-200 dark:border-purple-800/50">
              <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2 text-sm">Key Formulae</h4>
              <ul className="list-disc list-inside text-sm text-zinc-700 dark:text-zinc-300">
                {solution.importantFormulae.map((f, i) => <li key={i}><MarkdownRenderer content={f} /></li>)}
              </ul>
            </div>
          )}
          
          {solution.difficultyRating && (
            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-200 dark:border-zinc-700">
              <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Difficulty</span>
              <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-700 rounded-full text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {solution.difficultyRating}
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Practice Questions */}
      {solution.similarPracticeQuestions && solution.similarPracticeQuestions.length > 0 && (
        <motion.div variants={itemVariants} className="p-5 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-200 dark:border-indigo-800/50">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-semibold mb-3">
            <RefreshCw size={20} />
            <h3>Practice Questions</h3>
          </div>
          <div className="space-y-3">
            {solution.similarPracticeQuestions.map((q, i) => (
              <div key={i} className="p-3 bg-white dark:bg-zinc-800 rounded-xl shadow-sm text-sm text-zinc-700 dark:text-zinc-300">
                <MarkdownRenderer content={q} />
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {isLoading && (
        <div className="flex justify-center p-4">
          <div className="animate-pulse flex gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animation-delay-200"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animation-delay-400"></div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
