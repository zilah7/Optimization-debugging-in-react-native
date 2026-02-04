
import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
}

// Optimization Technique: React.memo to prevent unnecessary re-renders
const ButtonAnimated: React.FC<ButtonProps> = React.memo(({ label, onClick, variant = 'primary', className = '' }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-white text-indigo-600 border border-indigo-100 hover:border-indigo-300 shadow-sm';
      case 'danger':
        return 'bg-rose-500 text-white hover:bg-rose-600 shadow-rose-200';
      default:
        return 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200';
    }
  };

  console.log(`[RENDER] ButtonAnimated: ${label}`);

  return (
    <button
      onClick={onClick}
      className={`
        relative overflow-hidden
        px-6 py-2.5 rounded-xl font-bold text-sm
        transition-all duration-200
        active:scale-95 shadow-md
        group
        ${getVariantStyles()}
        ${className}
      `}
    >
      <span className="relative z-10">{label}</span>
      <div className="absolute inset-0 w-0 bg-white/10 transition-all duration-300 group-hover:w-full group-active:bg-white/20"></div>
    </button>
  );
});

export default ButtonAnimated;
