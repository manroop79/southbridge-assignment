import { useCallback } from 'react';
import { estimateTokens } from '@/lib/utils';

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

