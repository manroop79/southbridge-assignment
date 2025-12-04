import { useState, useCallback } from 'react';
import { ChatMessage } from '@/lib/types';
import { initialMessages, mockResponses } from '@/lib/mock-data';
import { useStreamingSimulation } from './useStreamingSimulation';
import { estimateTokens } from '@/lib/utils';

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isStreaming, setIsStreaming] = useState(false);

  const { startStreaming } = useStreamingSimulation();

  const simulateAssistantResponse = useCallback((prompt: string) => {
    setIsStreaming(true);

    // Determine which mock response to use
    const responseKey = 
      prompt.toLowerCase().includes('code') ? 'code' :
      prompt.toLowerCase().includes('explain') ? 'explain' :
      'default';
    
    const response = mockResponses[responseKey];

    const reasoningId = `msg-${Date.now()}-reasoning`;
    const answerId = `msg-${Date.now()}-answer`;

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

  const sendUserMessage = useCallback((content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content,
      createdAt: Date.now(),
      tokens: estimateTokens(content),
    };

    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => simulateAssistantResponse(content), 300);
  }, [simulateAssistantResponse]);

  const addMockConversation = useCallback(() => {
    sendUserMessage('This is a test message to demonstrate streaming behavior and scroll functionality!');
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

