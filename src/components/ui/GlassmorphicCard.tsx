
import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassmorphicCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glowEffect?: boolean;
}

const GlassmorphicCard: React.FC<GlassmorphicCardProps> = ({
  children,
  className,
  hoverEffect = false,
  glowEffect = false,
}) => {
  return (
    <div
      className={cn(
        'glass rounded-2xl p-6 transition-all duration-300',
        hoverEffect && 'hover:-translate-y-2 hover:shadow-tech-blue/20 hover:shadow-xl',
        glowEffect && 'shadow-[0_0_15px_rgba(14,165,233,0.3)]',
        className
      )}
    >
      {children}
    </div>
  );
};

export default GlassmorphicCard;
