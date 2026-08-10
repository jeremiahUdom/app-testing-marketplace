import { useState } from "react"

export const useTesterReward = (initial = 20, creditsPerTester = 5) => {
  const [testers, setTesters] = useState(initial)
  return { testers, setTesters, totalReward: testers * creditsPerTester }
}