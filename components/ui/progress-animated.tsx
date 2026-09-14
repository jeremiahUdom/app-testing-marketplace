"use client"
import { Progress } from "@/components/ui/progress"
import { useEffect, useState } from "react"

export function ProgressAnimated({
  value,
}:{
  value: number,
}) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setProgress(value), 500)
    return () => clearTimeout(timer)
  }, [value])

  return <Progress value={progress} />
}
