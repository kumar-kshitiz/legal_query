import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'outline' | 'secondary'| 'third';
};

export function Button({ children, className = '', variant = 'solid', ...props }: ButtonProps) {
  const base = 'rounded-full px-4 py-2 font-bold transition';
  const styles = {
    solid: 'bg-gradient-to-r from-[#FFBA49] to-[#99702C] text-white hover:text-black hover:scale-102 ',

    outline: 'border-2 border-[#EDAD44] text-white hover:bg-white hover:text-black hover:border-white',
    secondary: 'bg-[#A4A9AD] text-black hover:bg-white',
    third: 'bg-[#D9D9D9] text-black hover:bg-white',
  };

  return (
    <button {...props} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}
