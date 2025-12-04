import { ChatMessage, FileNode } from "./types";

/**
 * Initial mock messages to demonstrate UI
 */
export const initialMessages: ChatMessage[] = [
  {
    id: "msg-1",
    role: "system",
    content:
      "Welcome to Modern Agent UI. I'm an AI assistant that can help you understand and work with code. Feel free to ask me anything!",
    createdAt: Date.now() - 300000,
    tokens: 32,
  },
  {
    id: "msg-2",
    role: "user",
    content:
      "Can you explain how the useChat hook works in this application?",
    createdAt: Date.now() - 240000,
    tokens: 15,
  },
  {
    id: "msg-3",
    role: "assistant_reasoning",
    content:
      "Let me analyze the useChat hook structure. I need to: 1) Understand the state management approach 2) Look at how messages are stored and updated 3) Check the streaming implementation 4) Review the public API exposed to components",
    createdAt: Date.now() - 180000,
    tokens: 52,
    parentId: "msg-4",
  },
  {
    id: "msg-4",
    role: "assistant",
    content:
      "The useChat hook is a custom React hook that manages the chat state and provides methods for sending messages and simulating streaming responses. It maintains an array of messages, tracks streaming status, and exposes functions like sendUserMessage() and simulateAssistantResponse(). The hook uses useState for message management and implements token-by-token streaming simulation to create a realistic typing effect.",
    createdAt: Date.now() - 120000,
    tokens: 78,
  },
];

export const mockResponses: Record<string, { reasoning: string; answer: string }> = {
  default: {
    reasoning:
      "Analyzing the user's query... Considering relevant context from the codebase... Formulating a comprehensive response that addresses the core question...",
    answer:
      "I understand your question. Let me provide a detailed explanation that covers the key concepts and implementation details you're asking about.",
  },
  code: {
    reasoning:
      "Breaking down the code structure... Identifying key patterns and architectural decisions... Preparing examples to illustrate the concept...",
    answer:
      "This code follows a clean architecture pattern with clear separation of concerns. The main component handles state management while delegating specific functionality to custom hooks and utility functions.",
  },
  explain: {
    reasoning:
      "Gathering relevant information... Cross-referencing with documentation... Structuring explanation in a logical flow...",
    answer:
      "Here's a comprehensive explanation: This feature works by combining React hooks with TypeScript for type safety. The implementation uses modern patterns like composition and declarative rendering.",
  },
};

export const mockFileTree: FileNode = {
  id: "root",
  name: "project",
  type: "directory",
  children: [
    {
      id: "readme",
      name: "README.md",
      type: "file",
      language: "markdown",
      content: `# Modern Agent UI

A production-quality frontend application featuring:

- 🤖 Intelligent chat interface with streaming responses
- 📁 Interactive file viewer with syntax highlighting
- 🎨 Modern, dark-themed UI with glassmorphic design
- ⚡ Built with Next.js, React 18, and TypeScript

## Features

### Chat Interface
- Token-by-token streaming simulation
- Different message types (user, assistant, reasoning)
- Smart scroll-to-bottom behavior
- Beautiful, responsive design

### File Viewer
- Hierarchical file tree navigation
- Syntax highlighting with Monaco Editor
- Support for multiple file types
- Clean, readable code display

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** Custom components with Radix UI primitives
- **Code Editor:** Monaco Editor

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the application.
`,
    },
    {
      id: "src",
      name: "src",
      type: "directory",
      children: [
        {
          id: "src-index",
          name: "index.tsx",
          type: "file",
          language: "typescript",
          content: `import React from 'react';
import { ChatPanel } from './components/ChatPanel';
import { FileViewer } from './components/FileViewer';

/**
 * Main application component
 * Implements a split-panel layout with chat and file viewer
 */
export default function App() {
  return (
    <div className="flex h-screen w-screen bg-slate-950">
      <div className="flex-1 border-r border-white/10">
        <ChatPanel />
      </div>
      <div className="flex-1">
        <FileViewer />
      </div>
    </div>
  );
}
`,
        },
        {
          id: "components",
          name: "components",
          type: "directory",
          children: [
            {
              id: "chat-panel",
              name: "ChatPanel.tsx",
              type: "file",
              language: "typescript",
              content: `import React, { useRef } from 'react';
import { useChat } from '../hooks/useChat';
import { useScrollStickToBottom } from '../hooks/useScrollStickToBottom';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { Button } from './ui/Button';
import { ArrowDown } from 'lucide-react';

/**
 * ChatPanel component
 * Displays chat messages with streaming support and smart scroll behavior
 */
export function ChatPanel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { messages, isStreaming, sendUserMessage, addMockConversation } = useChat();
  const { isAtBottom, scrollToBottom } = useScrollStickToBottom(scrollRef);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-white/10 p-4 bg-gradient-to-r from-slate-900 to-slate-800">
        <h1 className="text-xl font-semibold">Agent Chat</h1>
        <Button onClick={addMockConversation} size="sm" variant="outline">
          Add Mock Conversation
        </Button>
      </div>

      {/* Messages area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </div>

      {/* Scroll to bottom button */}
      {!isAtBottom && (
        <button
          onClick={scrollToBottom}
          className="absolute bottom-24 right-8 p-2 bg-primary rounded-full shadow-lg"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      )}

      {/* Input area */}
      <ChatInput onSend={sendUserMessage} disabled={isStreaming} />
    </div>
  );
}
`,
            },
            {
              id: "file-viewer",
              name: "FileViewer.tsx",
              type: "file",
              language: "typescript",
              content: `import React, { useState } from 'react';
import { FileTree } from './FileTree';
import { FileContent } from './FileContent';
import { mockFileTree } from '../lib/mock-data';
import { FileNode } from '../lib/types';

/**
 * FileViewer component
 * Displays a file tree and content viewer
 */
export function FileViewer() {
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['root', 'src']));

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedIds);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedIds(newExpanded);
  };

  return (
    <div className="flex h-full">
      <FileTree
        tree={mockFileTree}
        expandedIds={expandedIds}
        selectedFileId={selectedFile?.id}
        onToggleExpand={toggleExpand}
        onSelectFile={setSelectedFile}
      />
      <FileContent file={selectedFile} />
    </div>
  );
}
`,
            },
            {
              id: "message-bubble",
              name: "MessageBubble.tsx",
              type: "file",
              language: "typescript",
              content: `import React from 'react';
import { ChatMessage } from '../lib/types';
import { formatTime } from '../lib/utils';

interface MessageBubbleProps {
  message: ChatMessage;
}

/**
 * MessageBubble component
 * Renders a single chat message with appropriate styling based on role
 */
export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const isReasoning = message.role === 'assistant_reasoning';
  const isSystem = message.role === 'system';

  return (
    <div
      className={\`flex \${isUser ? 'justify-end' : 'justify-start'}\`}
    >
      <div
        className={\`max-w-[70%] rounded-xl px-4 py-3 \${
          isUser
            ? 'bg-blue-600 text-white'
            : isReasoning
            ? 'bg-slate-800/50 border border-slate-700 text-slate-300'
            : isSystem
            ? 'bg-slate-900/50 text-slate-400 text-center'
            : 'bg-slate-800 text-white'
        }\`}
      >
        {isReasoning && (
          <div className="text-xs text-slate-400 mb-1">
            🧠 Reasoning (internal)
          </div>
        )}
        <div className="whitespace-pre-wrap break-words">
          {message.content}
          {message.isStreaming && (
            <span className="inline-block w-2 h-4 ml-1 bg-current animate-pulse" />
          )}
        </div>
        <div className="text-xs opacity-60 mt-1">
          {formatTime(message.createdAt)}
        </div>
      </div>
    </div>
  );
}
`,
            },
          ],
        },
        {
          id: "hooks",
          name: "hooks",
          type: "directory",
          children: [
            {
              id: "use-chat",
              name: "useChat.ts",
              type: "file",
              language: "typescript",
              content: `import { useState, useCallback } from 'react';
import { ChatMessage } from '../lib/types';
import { initialMessages, mockResponses } from '../lib/mock-data';
import { useStreamingSimulation } from './useStreamingSimulation';
import { estimateTokens } from '../lib/utils';

/**
 * Custom hook for managing chat state and streaming responses
 * 
 * Provides:
 * - Message state management
 * - User message handling
 * - Mock streaming simulation
 * - Conversation clearing
 */
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isStreaming, setIsStreaming] = useState(false);

  const { startStreaming } = useStreamingSimulation();

  const sendUserMessage = useCallback((content: string) => {
    const userMessage: ChatMessage = {
      id: \`msg-\${Date.now()}-user\`,
      role: 'user',
      content,
      createdAt: Date.now(),
      tokens: estimateTokens(content),
    };

    setMessages((prev) => [...prev, userMessage]);
    
    // Simulate assistant response
    simulateAssistantResponse(content);
  }, []);

  const simulateAssistantResponse = useCallback((prompt: string) => {
    setIsStreaming(true);

    // Determine which mock response to use
    const responseKey = 
      prompt.toLowerCase().includes('code') ? 'code' :
      prompt.toLowerCase().includes('explain') ? 'explain' :
      'default';
    
    const response = mockResponses[responseKey];

    // Add reasoning message first
    const reasoningId = \`msg-\${Date.now()}-reasoning\`;
    const answerId = \`msg-\${Date.now()}-answer\`;

    const reasoningMessage: ChatMessage = {
      id: reasoningId,
      role: 'assistant_reasoning',
      content: '',
      createdAt: Date.now(),
      isStreaming: true,
      parentId: answerId,
    };

    setMessages((prev) => [...prev, reasoningMessage]);

    // Stream reasoning
    startStreaming({
      fullText: response.reasoning,
      onChunk: (partial, tokens) => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === reasoningId
              ? { ...msg, content: partial, tokens }
              : msg
          )
        );
      },
      onComplete: () => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === reasoningId
              ? { ...msg, isStreaming: false }
              : msg
          )
        );

        // Now stream the actual answer
        const answerMessage: ChatMessage = {
          id: answerId,
          role: 'assistant',
          content: '',
          createdAt: Date.now(),
          isStreaming: true,
        };

        setMessages((prev) => [...prev, answerMessage]);

        startStreaming({
          fullText: response.answer,
          onChunk: (partial, tokens) => {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === answerId
                  ? { ...msg, content: partial, tokens }
                  : msg
              )
            );
          },
          onComplete: () => {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === answerId
                  ? { ...msg, isStreaming: false }
                  : msg
              )
            );
            setIsStreaming(false);
          },
          delayMs: 20,
        });
      },
      delayMs: 15,
    });
  }, [startStreaming]);

  const addMockConversation = useCallback(() => {
    sendUserMessage('This is a test message to see the streaming behavior in action!');
  }, [sendUserMessage]);

  const clearConversation = useCallback(() => {
    setMessages(initialMessages);
  }, []);

  return {
    messages,
    isStreaming,
    sendUserMessage,
    simulateAssistantResponse,
    addMockConversation,
    clearConversation,
  };
}
`,
            },
            {
              id: "use-streaming",
              name: "useStreamingSimulation.ts",
              type: "file",
              language: "typescript",
              content: `import { useCallback } from 'react';
import { estimateTokens } from '../lib/utils';

interface StreamingOptions {
  fullText: string;
  onChunk: (partialText: string, tokens: number) => void;
  onComplete: () => void;
  delayMs?: number;
}

/**
 * Hook for simulating token-by-token streaming
 * 
 * Breaks text into chunks and emits them gradually to simulate
 * a streaming response from an AI model.
 */
export function useStreamingSimulation() {
  const startStreaming = useCallback(
    ({ fullText, onChunk, onComplete, delayMs = 20 }: StreamingOptions) => {
      // Split text into words for smoother streaming
      const words = fullText.split(' ');
      let currentIndex = 0;

      const interval = setInterval(() => {
        if (currentIndex < words.length) {
          const partial = words.slice(0, currentIndex + 1).join(' ');
          const tokens = estimateTokens(partial);
          onChunk(partial, tokens);
          currentIndex++;
        } else {
          clearInterval(interval);
          onComplete();
        }
      }, delayMs);

      return () => clearInterval(interval);
    },
    []
  );

  return { startStreaming };
}
`,
            },
            {
              id: "use-scroll",
              name: "useScrollStickToBottom.ts",
              type: "file",
              language: "typescript",
              content: `import { useEffect, useState, useCallback, RefObject } from 'react';

/**
 * Hook for managing scroll-to-bottom behavior
 * 
 * Features:
 * - Detects when user is at the bottom of scrollable container
 * - Auto-scrolls to bottom when new content arrives (if already at bottom)
 * - Prevents auto-scroll if user has scrolled up
 * - Provides manual scroll-to-bottom function
 * 
 * @param containerRef - Ref to the scrollable container
 * @param threshold - Distance from bottom to be considered "at bottom" (default: 100px)
 */
export function useScrollStickToBottom(
  containerRef: RefObject<HTMLElement>,
  threshold: number = 100
) {
  const [isAtBottom, setIsAtBottom] = useState(true);

  // Check if user is at bottom
  const checkIfAtBottom = useCallback(() => {
    const container = containerRef.current;
    if (!container) return false;

    const { scrollHeight, scrollTop, clientHeight } = container;
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
    return distanceFromBottom < threshold;
  }, [containerRef, threshold]);

  // Scroll to bottom programmatically
  const scrollToBottom = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: 'smooth',
    });
    setIsAtBottom(true);
  }, [containerRef]);

  // Listen for scroll events
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setIsAtBottom(checkIfAtBottom());
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [containerRef, checkIfAtBottom]);

  // Auto-scroll when content changes (if at bottom)
  useEffect(() => {
    if (isAtBottom) {
      const container = containerRef.current;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }
  }, [containerRef, isAtBottom]);

  return {
    isAtBottom,
    scrollToBottom,
  };
}
`,
            },
          ],
        },
      ],
    },
    {
      id: "package-json",
      name: "package.json",
      type: "file",
      language: "json",
      content: `{
  "name": "modern-agent-ui",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@monaco-editor/react": "^4.6.0",
    "next": "14.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.294.0"
  },
  "devDependencies": {
    "@types/node": "^20.10.5",
    "@types/react": "^18.2.45",
    "@types/react-dom": "^18.2.18",
    "typescript": "^5.3.3"
  }
}
`,
    },
  ],
};

