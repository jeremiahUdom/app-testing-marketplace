import { useState } from "react"
import { INITIAL_TESTERS_NEEDED, REWARD_PER_TESTER } from "../lib/constants/constants"

export const useTesterReward = (initial = INITIAL_TESTERS_NEEDED, creditsPerTester = REWARD_PER_TESTER) => {
  const [testers, setTesters] = useState(initial)
  return { testers, setTesters, totalReward: testers * creditsPerTester }
}