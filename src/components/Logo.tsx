import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-8 w-auto", showText = true }) => {
  return (
    <svg 
      viewBox="0 0 200 60" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Emerald Sparkle Diamond */}
      <path d="M20 30L30 20L40 30L30 40Z" fill="#047857" />
      {/* Orbit Circle */}
      <circle cx="30" cy="30" r="15" stroke="#0D3E35" strokeWidth="2.5" fill="none" opacity="0.3" />
      {/* Brand Text */}
      {showText && (
        <text 
          x="55" 
          y="38" 
          fontFamily="var(--font-sans), sans-serif" 
          fontWeight="bold" 
          fontSize="24" 
          fill="currentColor"
          className="text-primary transition-colors duration-300"
        >
          Sparkle
        </text>
      )}
    </svg>
  );
};
