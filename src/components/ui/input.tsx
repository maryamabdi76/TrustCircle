import * as React from 'react';

import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-xl border border-input bg-white/80 px-3 py-4 text-base shadow-sm shadow-black/[0.02] transition-all file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-[#ff927b] focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-[#ff775e]/15 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-white/[0.04]',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
