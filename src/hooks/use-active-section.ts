
'use client';

import { useState, useEffect, useCallback } from 'react';

export function useActiveSection(sectionIds: string[], options?: IntersectionObserverInit): string | null {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handleIntersect = useCallback((entries: IntersectionObserverEntry[]) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id);
      }
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-50% 0px -50% 0px',
      ...options,
    });

    sectionIds.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sectionIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [sectionIds, options, handleIntersect]);

  return activeSection;
}
