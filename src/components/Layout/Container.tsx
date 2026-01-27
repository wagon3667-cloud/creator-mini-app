import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export const Container = ({ children, className = '' }: ContainerProps) => {
  return (
    <div className={`px-4 py-6 pb-20 ${className}`}>
      {children}
    </div>
  );
};
