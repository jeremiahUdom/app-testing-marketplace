import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react'
import type {LucideIcon} from "lucide-react"

type QuickActionItemProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
};

const QuickActionItem = ({ title, description, icon: Icon, path }: QuickActionItemProps) => {
  return (
    // TODO: fix link
    <Link href={path} className="flex items-center justify-between gap-2 p-2 rounded-md border border-border hover:bg-secondary transition-all">
      <span className='flex gap-4 items-center'>
        <span>
          <Icon className='w-4 h-4' />
        </span>
        <span>
          <p className="font-semibold text-foreground text-sm">{title}</p>
          <p className="text-muted-foreground text-xs">{description}</p>
        </span>
      </span>
      <span>
        <ChevronRight className='w-5 h-5' />
      </span>
    </Link>
  )
}

export default QuickActionItem