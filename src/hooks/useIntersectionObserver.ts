import { useEffect, useRef } from 'react';

interface IntersectionObserverHookOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
}

export function useIntersectionObserver(callback: IntersectionObserverCallback, options: IntersectionObserverHookOptions = {}) {
  const { root = null, rootMargin = '0px', threshold = 0 } = options;
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) {
      observer.current.disconnect();
    }
    observer.current = new IntersectionObserver(callback, { root, rootMargin, threshold });
    const { current: currentObserver } = observer;
    if (root && root instanceof Element) {
      currentObserver.observe(root);
    }
    return () => currentObserver.disconnect();
  }, [callback, root, rootMargin, threshold]);

  return observer.current;
}
