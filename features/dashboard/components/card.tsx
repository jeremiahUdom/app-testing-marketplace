import { cn } from '@/lib/utils';
import React from 'react'

const Card = ({
  children,
  className,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) => {
  return (
    <div className={cn("w-full flex-1 bg-card rounded-md p-4 border border-border", className)}>
      {children}
    </div>
  )
}

export default Card