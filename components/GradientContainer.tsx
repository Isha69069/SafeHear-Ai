
import React from 'react';

interface GradientContainerProps {
  children: React.ReactNode;
  gradient: string;
}

const GradientContainer: React.FC<GradientContainerProps> = ({ children, gradient }) => {
  return (
    <div className={`w-full h-full p-8 flex flex-col items-center justify-center text-white text-center transition-all duration-500 ${gradient}`}>
      {children}
    </div>
  );
};

export default GradientContainer;
