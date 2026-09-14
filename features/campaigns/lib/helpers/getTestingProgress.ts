export const getTestingProgress = (
  joinedAt: Date | undefined,
  testDeadline: Date | undefined,
) => {
  if (!joinedAt || !testDeadline) {
    return {
      currentDay: 0,
      totalDays: 0,
    }
  }
  
  const now = new Date()

  const totalDays = Math.ceil(
    (testDeadline.getTime() - joinedAt.getTime()) /
      (1000 * 60 * 60 * 24)
  )

  const elapsedDays = Math.floor(
    (now.getTime() - joinedAt.getTime()) /
      (1000 * 60 * 60 * 24)
  )

  const currentDay = Math.min(
    Math.max(elapsedDays + 1, 1),
    totalDays
  )

  return {
    currentDay,
    totalDays,
  }
}