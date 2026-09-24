'use client';

import React, { useEffect, useRef, ReactNode } from 'react';

interface StaggerProps {
  children: ReactNode[];
  className?: string;
  staggerDelay?: number;
}

export default function Stagger({
  children,
  className = '',
  staggerDelay = 100,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && ref.current) {
          const items = ref.current.children;
          Array.from(items).forEach((item, index) => {
            setTimeout(() => {
              (item as HTMLElement).style.opacity = '1';
              (item as HTMLElement).style.transform = 'translateY(0)';
            }, index * staggerDelay);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [staggerDelay]);

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child) => (
        <div
          style={{
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.5s ease-out',
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
