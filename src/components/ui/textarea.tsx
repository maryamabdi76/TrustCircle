import * as React from 'react';

import { cn } from '@/lib/utils';

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        'flex min-h-[120px] w-full rounded-xl border border-input bg-white/80 px-3 py-3 text-base shadow-sm shadow-black/[0.02] placeholder:text-muted-foreground focus-visible:border-[#ff927b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ff775e]/15 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-white/[0.04]',
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
