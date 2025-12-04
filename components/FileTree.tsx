import React from 'react';
import { FileNode } from '@/lib/types';
import { ChevronRight, ChevronDown, File, Folder, FolderOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileTreeProps {
  tree: FileNode;
  expandedIds: Set<string>;
  selectedFileId?: string | null;
  onToggleExpand: (id: string) => void;
  onSelectFile: (file: FileNode) => void;
  level?: number;
}

export function FileTree({
  tree,
  expandedIds,
  selectedFileId,
  onToggleExpand,
  onSelectFile,
  level = 0,
}: FileTreeProps) {
  const isExpanded = expandedIds.has(tree.id);
  const isSelected = selectedFileId === tree.id;
  const isDirectory = tree.type === 'directory';

  const handleClick = () => {
    if (isDirectory) {
      onToggleExpand(tree.id);
    } else {
      onSelectFile(tree);
    }
  };

  const Icon = isDirectory
    ? isExpanded
      ? FolderOpen
      : Folder
    : File;

  return (
    <div>
      {/* Node row */}
      <div
        onClick={handleClick}
        className={cn(
          'flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 cursor-pointer transition-colors group',
          'hover:bg-white/5',
          isSelected && 'bg-blue-600/20 border-l-2 border-blue-500',
          !isSelected && 'border-l-2 border-transparent'
        )}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
      >
        {isDirectory && (
          <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0">
            {isExpanded ? (
              <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
            )}
          </div>
        )}
        {!isDirectory && <div className="w-3.5 sm:w-4" />}

        {/* Icon */}
        <Icon
          className={cn(
            'w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0',
            isDirectory
              ? 'text-blue-400'
              : tree.language === 'typescript'
              ? 'text-blue-400'
              : tree.language === 'markdown'
              ? 'text-slate-400'
              : tree.language === 'json'
              ? 'text-yellow-400'
              : 'text-slate-400'
          )}
        />

        {/* Name */}
        <span
          className={cn(
            'text-xs sm:text-sm truncate',
            isSelected ? 'text-white font-medium' : 'text-slate-300'
          )}
        >
          {tree.name}
        </span>
      </div>

      {isDirectory && isExpanded && tree.children && (
        <div>
          {tree.children.map((child) => (
            <FileTree
              key={child.id}
              tree={child}
              expandedIds={expandedIds}
              selectedFileId={selectedFileId}
              onToggleExpand={onToggleExpand}
              onSelectFile={onSelectFile}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

