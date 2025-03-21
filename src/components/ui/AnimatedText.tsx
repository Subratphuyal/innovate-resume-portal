
import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  text: string;
  className?: string;
  once?: boolean;
  direction?: 'up' | 'right';
  delay?: number;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className,
  once = true,
  direction = 'up',
  delay = 0
}) => {
  const elementRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              element.classList.add(
                direction === 'up' ? 'animate-slide-up' : 'animate-reveal-right'
              );
            }, delay);
            
            if (once) {
              observer.unobserve(element);
            }
          } else if (!once) {
            element.classList.remove(
              direction === 'up' ? 'animate-slide-up' : 'animate-reveal-right'
            );
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [once, direction, delay]);

  return (
    <h2 
      ref={elementRef} 
      className={cn(
        'opacity-0',
        className
      )}
    >
      {text}
    </h2>
  );
};

export default AnimatedText;
