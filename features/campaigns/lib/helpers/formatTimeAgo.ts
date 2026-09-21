export const formatTimeAgo = (date: Date | string): string => {
  const now = new Date()
  const past = new Date(date)

  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000)

  if (diffInSeconds < 60) {
    return "Just now"
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60)

  if (diffInMinutes < 60) {
    return `${diffInMinutes} min${diffInMinutes === 1 ? "" : "s"} ago`
  }

  const diffInHours = Math.floor(diffInMinutes / 60)

  if (diffInHours < 24) {
    return `${diffInHours} hr${diffInHours === 1 ? "" : "s"} ago`
  }

  const diffInDays = Math.floor(diffInHours / 24)

  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays === 1 ? "" : "s"} ago`
  }

  const diffInWeeks = Math.floor(diffInDays / 7)

  if (diffInWeeks < 4) {
    return `${diffInWeeks} week${diffInWeeks === 1 ? "" : "s"} ago`
  }

  const diffInMonths = Math.floor(diffInDays / 30)

  if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths === 1 ? "" : "s"} ago`
  }

  const diffInYears = Math.floor(diffInDays / 365)

  return `${diffInYears} year${diffInYears === 1 ? "" : "s"} ago`
}

export const formatDatePosted = (date: Date | string) => {
  const feedbackDate = new Date(date)
  const now = new Date()

  const diffMs = now.getTime() - feedbackDate.getTime()
  const diffHours = diffMs / (1000 * 60 * 60)

  // Today
  if (feedbackDate.toDateString() === now.toDateString()) {
    if (diffHours < 1) {
      const minutes = Math.floor(diffMs / (1000 * 60))

      if (minutes < 1) return "Just now"
      return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`
    }

    const hours = Math.floor(diffHours)
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`
  }

  // Same year
  if (feedbackDate.getFullYear() === now.getFullYear()) {
    return feedbackDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  // Previous years
  return feedbackDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export const formatCampaignDate = (date: Date | string) => {
  const parsedDate = new Date(date);
  const now = new Date();

  const options: Intl.DateTimeFormatOptions =
    parsedDate.getFullYear() === now.getFullYear()
      ? { month: "short", day: "numeric" }
      : { month: "short", day: "numeric", year: "numeric" };

  return parsedDate.toLocaleDateString("en-US", options);
}