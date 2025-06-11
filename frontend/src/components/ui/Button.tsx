import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'outline' | 'secondary';
};

export function Button({ children, className = '', variant = 'solid', ...props }: ButtonProps) {
  const base = 'rounded-full px-4 py-2 font-bold transition';
  const styles = {
    solid: 'bg-gradient-to-b from-[#e8a42f] via-[#ab8011] via-55% to-[#f2c00c]',
    outline: 'border border-white text-white hover:bg-white hover:text-black',
    secondary: 'bg-gray-200 text-black hover:bg-white',
  };

  return (
    <button {...props} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}
