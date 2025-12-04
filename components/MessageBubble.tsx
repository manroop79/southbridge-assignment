'use client';

import React, { useState, useMemo } from 'react';
import { ChatMessage } from '@/lib/types';
import { formatTime } from '@/lib/utils';
import { Brain, User, Bot, Info, Copy, Check } from 'lucide-react';
import { useToast } from './ui/toast';

interface MessageBubbleProps {
  message: ChatMessage;
}

/**
 * MessageBubble component
 * Renders a single chat message with appropriate styling based on role
 * Optimized with React.memo and useMemo for performance
 */
export const MessageBubble = React.memo(function MessageBubble({
  message,
}: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();

  // Memoize computed values to avoid recalculation on every render
  const { isUser, isReasoning, isSystem, isAssistant, Icon } = useMemo(() => {
    const isUser = message.role === 'user';
    const isReasoning = message.role === 'assistant_reasoning';
    const isSystem = message.role === 'system';
    const isAssistant = message.role === 'assistant';
    const Icon = isUser ? User : isReasoning ? Brain : isSystem ? Info : Bot;
    return { isUser, isReasoning, isSystem, isAssistant, Icon };
  }, [message.role]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      addToast({
        description: 'Message copied to clipboard',
        variant: 'success',
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      addToast({
        description: 'Failed to copy message',
        variant: 'error',
      });
    }
  };

  return (
    <div
      className={`flex gap-2 sm:gap-3 group animate-in fade-in slide-in-from-bottom-2 duration-300 ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      {/* Avatar */}
      <div
        className={`shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
          isUser
            ? 'bg-blue-600 group-hover:bg-blue-700'
            : isReasoning
            ? 'bg-purple-600/20 border border-purple-500/50 group-hover:border-purple-500/70'
            : isSystem
            ? 'bg-slate-700/50 group-hover:bg-slate-700/70'
            : 'bg-emerald-600 group-hover:bg-emerald-700'
        }`}
      >
        <Icon className="w-4 h-4" />
      </div>

      <div
        className={`flex flex-col gap-1 max-w-[85%] sm:max-w-[75%] lg:max-w-[70%] ${
          isUser ? 'items-end' : 'items-start'
        }`}
      >

        {!isUser && (
          <div className="text-xs text-slate-400 px-1">
            {isReasoning
              ? '🧠 Internal Reasoning'
              : isSystem
              ? 'System'
              : 'Assistant'}
          </div>
        )}

        {/* Message bubble with hover actions */}
        <div
          className={`relative rounded-2xl px-4 py-3 shadow-lg transition-all duration-200 hover:shadow-xl ${
            isUser
              ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white'
              : isReasoning
              ? 'bg-slate-800/50 border border-purple-500/30 text-slate-300'
              : isSystem
              ? 'bg-slate-900/50 border border-slate-700/50 text-slate-400'
              : 'bg-gradient-to-br from-slate-800 to-slate-800/80 text-white border border-white/5'
          }`}
        >
          {/* Copy button - appears on hover */}
          {message.content && (
            <button
              onClick={handleCopy}
              className={`absolute top-2 ${
                isUser ? 'left-2' : 'right-2'
              } opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-white/10`}
              aria-label="Copy message"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {message.content || (
              <span className="text-slate-500 italic">Thinking...</span>
            )}
            {message.isStreaming && (
              <span className="inline-block w-1 h-4 ml-1 bg-current animate-pulse" />
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-2 text-xs text-slate-500 px-1">
          <span>{formatTime(message.createdAt)}</span>
          {message.tokens && (
            <>
              <span>•</span>
              <span>{message.tokens} tokens</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
});

