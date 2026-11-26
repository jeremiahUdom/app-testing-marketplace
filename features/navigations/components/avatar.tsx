
"use client"

import { useState } from "react"
import Image from "next/image"
import { UserRound } from "lucide-react"

type AvatarProps = {
  email: string
  avatarUrl: string | null
}

const Avatar = ({ email, avatarUrl }: AvatarProps) => {
  const [imageFailed, setImageFailed] = useState(false)

  if (avatarUrl && !imageFailed) {
    return (
      <Image
        src={avatarUrl}
        alt="Your profile avatar"
        width={36}
        height={36}
        unoptimized
        className="size-9 rounded-full object-cover"
        onError={() => setImageFailed(true)}
      />
    )
  }

  return (
    <span
      className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
      aria-hidden="true"
    >
      {email.charAt(0).toUpperCase() || <UserRound className="size-4" />}
    </span>
  )
}

export default Avatar
