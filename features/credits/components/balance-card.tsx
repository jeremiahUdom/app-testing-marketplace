import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const BalanceCard = ({
  balance,
}:{
  balance: number | null,
}) => {
  return (
    <div className="w-full bg-card rounded-md p-4 border border-border flex justify-between items-center">
      <span>
        <h3 className='font-semibold text-muted-foreground'>Balance</h3>
        <p className='font-bold text-2xl text-foreground'>{balance} cr</p>
      </span>
      <Link href="/">
        <Button>
          Buy Credits
        </Button>
      </Link>
    </div>
  )
}

export default BalanceCard