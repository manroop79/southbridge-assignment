'use client';

import React, { useState, useRef, KeyboardEvent, useEffect } from 'react';
import { Send } from 'lucide-react';
import { Button } from './ui/button';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

/**
 * ChatInput component
 * Provides a textarea for user input with send button
 * Supports Enter to send, Shift+Enter for newline
 * Keyboard shortcut: Cmd/Ctrl+K to focus
 */
export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Keyboard shortcut: Cmd/Ctrl+K to focus input
  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        textareaRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    
    // Auto-resize textarea with max height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 128)}px`;
    }
  };

  return (
    <div className="border-t border-white/10 bg-slate-900/50 backdrop-blur-sm p-2.5 sm:p-3 md:p-4">
      <div className="flex gap-2 sm:gap-2.5 md:gap-3 items-end max-w-4xl mx-auto">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            disabled={disabled}
            rows={1}
            className="w-full bg-slate-800 text-white placeholder-slate-500 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 md:py-3 text-sm sm:text-base resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed max-h-32 overflow-y-auto transition-all duration-200"
          />
        </div>
        <Button
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          size="icon"
          className="h-[38px] w-[38px] sm:h-[42px] sm:w-[42px] md:h-[46px] md:w-[46px] rounded-lg sm:rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition-all duration-200 hover:scale-105 active:scale-95 shrink-0"
          aria-label="Send message"
        >
          <Send className="w-4 h-4 sm:w-4 md:w-5 sm:h-4 md:h-5" />
        </Button>
      </div>
      <div className="text-[10px] sm:text-xs text-slate-500 text-center mt-1 sm:mt-1.5 md:mt-2 flex items-center justify-center gap-1.5 sm:gap-2 md:gap-4 flex-wrap px-2">
        {disabled ? (
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            Please wait...
          </span>
        ) : (
          <>
            <span className="text-[10px] sm:text-xs">Enter to send</span>
            <span className="hidden xs:inline text-[10px] sm:text-xs">• Shift+Enter for new line</span>
            <span className="hidden sm:inline text-xs">• Cmd/Ctrl+K to focus</span>
          </>
        )}
      </div>
    </div>
  );
}

