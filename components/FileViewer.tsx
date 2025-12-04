'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { FileTree } from './FileTree';
import { FileContent } from './FileContent';
import { mockFileTree } from '@/lib/mock-data';
import { FileNode } from '@/lib/types';
import { Folder, Search, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface FileViewerProps {
  onClose?: () => void;
}

/**
 * FileViewer component
 * Main container for file tree sidebar and content viewer
 * Includes search functionality
 * Responsive: Collapsible sidebar on mobile
 */
export function FileViewer({ onClose }: FileViewerProps) {
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSidebar, setShowSidebar] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(['root', 'src', 'components', 'hooks'])
  );

  const toggleExpand = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const newExpanded = new Set(prev);
      if (newExpanded.has(id)) {
        newExpanded.delete(id);
      } else {
        newExpanded.add(id);
      }
      return newExpanded;
    });
  }, []);

  const filteredTree = useMemo(() => {
    if (!searchQuery.trim()) return mockFileTree;

    const searchLower = searchQuery.toLowerCase();
    const expandIds = new Set<string>(['root']);

    const filterNode = (node: FileNode): FileNode | null => {
      const matches = node.name.toLowerCase().includes(searchLower);
      
      if (node.type === 'directory' && node.children) {
        const filteredChildren = node.children
          .map(filterNode)
          .filter((n): n is FileNode => n !== null);
        
        if (filteredChildren.length > 0 || matches) {
          expandIds.add(node.id);
          return {
            ...node,
            children: filteredChildren,
          };
        }
        return null;
      }
      
      return matches ? node : null;
    };

    const filtered = filterNode(mockFileTree);
    if (filtered) {
      setExpandedIds((prev) => new Set([...prev, ...expandIds]));
    }
    return filtered || mockFileTree;
  }, [searchQuery]);

  // On mobile, hide sidebar when file is selected
  const handleFileSelect = useCallback((file: FileNode) => {
    setSelectedFile(file);
    // On mobile, hide sidebar when file is selected
    if (window.innerWidth < 1024) {
      setShowSidebar(false);
    }
  }, []);

  return (
    <div className="flex h-full relative">
      {/* File tree sidebar */}
      <div
        className={`absolute lg:relative inset-y-0 left-0 z-20 flex flex-col bg-slate-900/95 lg:bg-slate-900/30 border-r border-white/10 transition-transform duration-300 ${
          showSidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${selectedFile ? 'w-full lg:w-80' : 'w-full lg:w-80'}`}
      >
        {/* Sidebar header */}
        <div className="border-b border-white/10 px-3 sm:px-4 py-3 sm:py-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
          <div className="flex items-center justify-between mb-2.5 sm:mb-3">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Folder className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
              <h2 className="text-base sm:text-lg font-semibold text-white">Files</h2>
            </div>
            {/* Close button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // If onClose is provided, use it (closes file viewer/tab)
                // Otherwise, just close the sidebar on mobile
                if (onClose) {
                  onClose();
                } else if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                  setShowSidebar(false);
                }
              }}
              className="p-1.5 hover:bg-slate-700 rounded transition-colors"
              aria-label={onClose ? "Close file viewer" : "Close sidebar"}
              type="button"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
          
          {/* Search input */}
          <div className="relative">
            <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files..."
              className="w-full bg-slate-800 text-white placeholder-slate-500 rounded-lg px-8 sm:px-9 py-1.5 sm:py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-700 rounded transition-colors"
              >
                <X className="w-3.5 h-3.5 text-slate-400" />
              </button>
            )}
          </div>
        </div>

        {/* File tree */}
        <div className="flex-1 overflow-y-auto py-1.5 sm:py-2 scroll-smooth">
          <FileTree
            tree={filteredTree}
            expandedIds={expandedIds}
            selectedFileId={selectedFile?.id}
            onToggleExpand={toggleExpand}
            onSelectFile={handleFileSelect}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col relative">
        {/* Toggle sidebar button (mobile) */}
        {!showSidebar && (
          <button
            onClick={() => setShowSidebar(true)}
            className="absolute top-2.5 sm:top-3 md:top-4 left-2.5 sm:left-3 md:left-4 z-10 p-1.5 sm:p-2 bg-slate-800 hover:bg-slate-700 rounded-lg border border-white/10 transition-all lg:hidden shadow-lg"
            aria-label="Show file tree"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300" />
          </button>
        )}
        <FileContent file={selectedFile} />
      </div>
    </div>
  );
}

