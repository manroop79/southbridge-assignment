import { useEffect, useState, useCallback, RefObject, useRef } from 'react';

/**
 * Hook for managing scroll-to-bottom behavior
 * 
 * Features:
 * - Detects when user is at the bottom of scrollable container
 * - Auto-scrolls to bottom when new content arrives (if already at bottom)
 * - Prevents auto-scroll if user has scrolled up
 * - Provides manual scroll-to-bottom function
 * - Optimized with debouncing for performance
 * 
 * @param containerRef - Ref to the scrollable container
 * @param threshold - Distance from bottom to be considered "at bottom" (default: 100px)
 */
export function useScrollStickToBottom(
  containerRef: RefObject<HTMLElement>,
  threshold: number = 100
) {
  const [isAtBottom, setIsAtBottom] = useState(true);
  const rafRef = useRef<number | null>(null);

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

  // Listen for scroll events with debouncing via requestAnimationFrame
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      // Cancel previous RAF if it exists
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      // Use RAF to batch scroll checks
      rafRef.current = requestAnimationFrame(() => {
        setIsAtBottom(checkIfAtBottom());
        rafRef.current = null;
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [containerRef, checkIfAtBottom]);

  // Auto-scroll when content changes (if at bottom)
  useEffect(() => {
    if (isAtBottom) {
      const container = containerRef.current;
      if (container) {
        // Use requestAnimationFrame to ensure DOM has updated
        const rafId = requestAnimationFrame(() => {
          container.scrollTop = container.scrollHeight;
        });
        return () => cancelAnimationFrame(rafId);
      }
    }
  });

  return {
    isAtBottom,
    scrollToBottom,
  };
}

