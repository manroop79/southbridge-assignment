'use client';

import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import { useChat } from '@/hooks/useChat';
import { useScrollStickToBottom } from '@/hooks/useScrollStickToBottom';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { Button } from './ui/button';
import { useToast } from './ui/toast';
import { ArrowDown, Plus, Trash2, X, Folder } from 'lucide-react';

interface ChatPanelProps {
  onToggleFileViewer?: () => void;
  showFileViewer?: boolean;
}

export function ChatPanel({ onToggleFileViewer, showFileViewer }: ChatPanelProps = {}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { messages, isStreaming, sendUserMessage, addMockConversation, clearConversation } = useChat();
  const { isAtBottom, scrollToBottom } = useScrollStickToBottom(scrollRef);
  const { addToast } = useToast();

  // Scroll to bottom on mount
  useEffect(() => {
    scrollToBottom();
  }, []);

  // Memoize message list to prevent unnecessary re-renders
  const messageList = useMemo(
    () => messages.map((message) => (
      <MessageBubble key={message.id} message={message} />
    )),
    [messages]
  );

  const handleClearConversation = useCallback(() => {
    clearConversation();
    addToast({
      description: 'Conversation cleared',
      variant: 'info',
    });
  }, [clearConversation, addToast]);

  const handleAddDemo = useCallback(() => {
    addMockConversation();
    addToast({
      description: 'Adding demo conversation...',
      variant: 'info',
    });
  }, [addMockConversation, addToast]);

  return (
    <div className="flex flex-col h-full relative">
      {/* Header */}
      <div className="border-b border-white/10 p-2.5 sm:p-3 md:p-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          <div className="min-w-0 flex-1">
            <h1 className="text-base sm:text-lg md:text-xl font-semibold text-white truncate">Agent Chat</h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 hidden sm:block">
              Powered by modern streaming AI
            </p>
          </div>
          <div className="flex gap-1 sm:gap-1.5 md:gap-2 shrink-0">
            {/* Toggle file viewer button (desktop only) */}
            {onToggleFileViewer && (
              <Button
                onClick={onToggleFileViewer}
                size="sm"
                variant="ghost"
                className="gap-2 transition-all hover:scale-105 p-2 hidden lg:flex"
                aria-label={showFileViewer ? "Close file viewer" : "Show file viewer"}
              >
                {showFileViewer ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Folder className="w-4 h-4" />
                )}
              </Button>
            )}
            <Button
              onClick={handleAddDemo}
              size="sm"
              variant="outline"
              className="gap-1.5 sm:gap-2 transition-all hover:scale-105 text-xs sm:text-sm px-2 sm:px-3"
              disabled={isStreaming}
            >
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Add Demo</span>
            </Button>
            <Button
              onClick={handleClearConversation}
              size="sm"
              variant="ghost"
              className="gap-2 transition-all hover:scale-105 p-2"
              disabled={isStreaming}
              aria-label="Clear conversation"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 sm:py-5 md:py-6 pb-20 sm:pb-24 md:pb-32 space-y-4 sm:space-y-5 md:space-y-6 scroll-smooth"
      >
        {messageList}
        
        {/* Streaming indicator */}
        {isStreaming && (
          <div className="flex gap-2 items-center text-slate-400 text-sm animate-in fade-in">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span>AI is thinking...</span>
          </div>
        )}
      </div>

      {/* Scroll to bottom button - fixed positioning within chat panel */}
      {!isAtBottom && (
        <button
          onClick={scrollToBottom}
          className="absolute bottom-28 sm:bottom-32 md:bottom-36 right-3 sm:right-4 md:right-6 p-2 sm:p-2.5 md:p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-all hover:scale-110 active:scale-95 z-20 animate-in fade-in slide-in-from-bottom-2"
          aria-label="Scroll to latest message"
        >
          <ArrowDown className="w-4 h-4 sm:w-4 md:w-5 sm:h-4 md:h-5" />
        </button>
      )}

      {/* Input area */}
      <ChatInput onSend={sendUserMessage} disabled={isStreaming} />
    </div>
  );
}

