'use client';

import React, { useState } from 'react';
import { ChatPanel } from '@/components/ChatPanel';
import { FileViewer } from '@/components/FileViewer';
import { MessageSquare, Folder } from 'lucide-react';

/**
 * Main application page
 * Implements a responsive split-panel layout with chat and file viewer
 * Mobile: Tab-based navigation
 * Desktop: Side-by-side panels
 */
export default function Home() {
  const [activeTab, setActiveTab] = useState<'chat' | 'files'>('chat');
  const [showFileViewer, setShowFileViewer] = useState(true);

  return (
    <main className="flex h-screen w-screen bg-slate-950 overflow-hidden">
      {/* Desktop layout: side-by-side panels */}
      <div className="hidden lg:flex w-full">
        {/* Left: Chat panel */}
        <div className={`${showFileViewer ? 'w-[45%]' : 'w-full'} border-r border-white/10 flex flex-col transition-all duration-300`}>
          <ChatPanel onToggleFileViewer={() => setShowFileViewer(!showFileViewer)} showFileViewer={showFileViewer} />
        </div>

        {/* Right: File viewer */}
        {showFileViewer && (
          <div className="w-[55%] flex flex-col">
            <FileViewer onClose={() => setShowFileViewer(false)} />
          </div>
        )}
      </div>

      {/* Mobile/Tablet layout: Tab-based navigation */}
      <div className="flex flex-col w-full h-full lg:hidden">
        {/* Tab navigation */}
        <div className="flex border-b border-white/10 bg-slate-900/50">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3 transition-all ${
              activeTab === 'chat'
                ? 'bg-slate-800 text-blue-400 border-b-2 border-blue-500'
                : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
            }`}
          >
            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="font-medium text-sm sm:text-base">Chat</span>
          </button>
          <button
            onClick={() => setActiveTab('files')}
            className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3 transition-all ${
              activeTab === 'files'
                ? 'bg-slate-800 text-blue-400 border-b-2 border-blue-500'
                : 'text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
            }`}
          >
            <Folder className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="font-medium text-sm sm:text-base">Files</span>
          </button>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-hidden relative">
          {/* Chat panel */}
          <div
            className={`absolute inset-0 transition-transform duration-300 ${
              activeTab === 'chat' ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <ChatPanel />
          </div>

          {/* File viewer */}
          <div
            className={`absolute inset-0 transition-transform duration-300 ${
              activeTab === 'files' ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <FileViewer onClose={() => setActiveTab('chat')} />
          </div>
        </div>
      </div>
    </main>
  );
}

