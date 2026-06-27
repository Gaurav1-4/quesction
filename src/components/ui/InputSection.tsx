'use client';

import { useState, useRef } from 'react';
import { Camera, FileText, Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface InputSectionProps {
  onSubmit: (text: string, imageBase64?: string) => void;
  isLoading: boolean;
}

export default function InputSection({ onSubmit, isLoading }: InputSectionProps) {
  const [text, setText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;
    onSubmit(text, imagePreview || undefined);
    setText('');
    setImagePreview(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md rounded-3xl shadow-xl border border-zinc-200 dark:border-zinc-800">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {imagePreview && (
          <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imagePreview} alt="Upload preview" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => setImagePreview(null)}
              className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
            >
              ✕
            </button>
          </div>
        )}

        <div className="flex items-end gap-2">
          <div className="flex-1 bg-zinc-100 dark:bg-zinc-800 rounded-2xl p-2 flex items-center transition-all focus-within:ring-2 focus-within:ring-blue-500">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask a question..."
              className="w-full bg-transparent border-none focus:outline-none resize-none px-3 py-2 text-zinc-900 dark:text-zinc-100 max-h-32 min-h-[44px]"
              rows={text.split('\n').length > 1 ? Math.min(text.split('\n').length, 4) : 1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            
            <div className="flex items-center gap-1 px-2 border-l border-zinc-300 dark:border-zinc-600">
              <input 
                type="file" 
                accept="image/*,application/pdf" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2 text-zinc-500 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-colors"
                title="Upload Image or PDF"
              >
                <Camera size={20} />
              </button>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isLoading || (!text.trim() && !imagePreview)}
            type="submit"
            className="p-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0 flex items-center justify-center transition-colors shadow-md shadow-blue-500/20"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </motion.button>
        </div>
      </form>
    </div>
  );
}
