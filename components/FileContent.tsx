'use client';

import React, { useState, useMemo } from 'react';
import { FileNode } from '@/lib/types';
import { FileCode, FileText, Copy, Check } from 'lucide-react';
import { useToast } from './ui/toast';
import { Button } from './ui/button';
import dynamic from 'next/dynamic';

// Dynamically import Monaco to avoid SSR issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="flex flex-col items-center gap-2">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <div className="text-slate-400">Loading editor...</div>
      </div>
    </div>
  ),
});

interface FileContentProps {
  file: FileNode | null;
}

export const FileContent = React.memo(function FileContent({ file }: FileContentProps) {
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();

  const monacoLanguage = useMemo(() => {
    if (!file?.language) return 'plaintext';
    const languageMap: Record<string, string> = {
      typescript: 'typescript',
      javascript: 'javascript',
      markdown: 'markdown',
      json: 'json',
      css: 'css',
      html: 'html',
      python: 'python',
    };
    return languageMap[file.language] || 'plaintext';
  }, [file?.language]);

  const handleCopy = async () => {
    if (!file?.content) return;
    try {
      await navigator.clipboard.writeText(file.content);
      setCopied(true);
      addToast({
        description: `Copied ${file.name} to clipboard`,
        variant: 'success',
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      addToast({
        description: 'Failed to copy file',
        variant: 'error',
      });
    }
  };

  if (!file || file.type === 'directory') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-slate-950/50 animate-in fade-in">
        <FileCode className="w-16 h-16 mb-4 opacity-20" />
        <p className="text-lg">Select a file to view its contents</p>
        <p className="text-sm mt-2 opacity-70">
          Choose a file from the tree on the left
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-950/50 animate-in fade-in">
      {/* File header with copy button */}
      <div className="border-b border-white/10 pl-12 sm:pl-4 md:pl-6 pr-3 sm:pr-4 md:pr-6 py-2.5 sm:py-3 md:py-4 bg-slate-900/50">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 min-w-0 flex-1 pr-2">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0" />
            <div className="min-w-0 flex-1">
              <h2 className="text-sm sm:text-base md:text-lg font-medium text-white truncate">{file.name}</h2>
              {file.language && (
                <p className="text-[10px] sm:text-xs md:text-sm text-slate-400 mt-0.5">
                  {file.language.toUpperCase()}
                </p>
              )}
            </div>
          </div>
          {file.content && (
            <Button
              onClick={handleCopy}
              size="sm"
              variant="outline"
              className="gap-1.5 sm:gap-2 transition-all hover:scale-105 shrink-0 text-xs sm:text-sm px-2 sm:px-3"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                  <span className="hidden xs:inline">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline">Copy</span>
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {/* File content with Monaco editor */}
      <div className="flex-1 overflow-hidden">
        <MonacoEditor
          height="100%"
          language={monacoLanguage}
          value={file.content || '// Empty file'}
          theme="vs-dark"
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 16, bottom: 16 },
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
            fontLigatures: true,
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            renderLineHighlight: 'none',
            scrollbar: {
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8,
            },
            wordWrap: 'on',
          }}
        />
      </div>
    </div>
  );
});

