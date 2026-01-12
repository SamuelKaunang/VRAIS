'use client';

import React, { forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  containerClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, containerClassName, ...props }, ref) => {
    return (
      <div className={cn('w-full space-y-1.5', containerClassName)}>
        {label && (
          <label className="block text-sm font-bold text-ink tracking-wide">
            {label}
          </label>
        )}

        <div className="relative">
          <motion.div
            animate={error ? { x: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <input
              type={type}
              className={cn(
                // Base styles - softer corners, better contrast
                'flex h-12 w-full rounded-lg border-2 bg-slate-50 px-4 py-3',
                'text-base font-semibold text-ink',
                'transition-all duration-200 ease-out',
                'placeholder:text-slate-400 placeholder:font-medium',
                'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white',
                'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-100',
                // Error state
                error
                  ? 'border-red-400 bg-red-50 text-red-800 focus:ring-red-400/50 placeholder:text-red-300'
                  : 'border-slate-200 hover:border-violet-400 focus:border-violet-500 focus:ring-violet-500/30 focus:bg-white',
                className
              )}
              ref={ref}
              {...props}
            />
          </motion.div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-3 text-red-500"
              >
                <AlertCircle className="h-5 w-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-xs font-bold text-red-500 flex items-center gap-1"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
