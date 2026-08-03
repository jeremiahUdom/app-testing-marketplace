export const ONBOARDING_STEPS = [
  {
    id: "1",
    title: "Choose a username",
    description: "This is how other developers will see you",
    action: "Choose username",
    link: "/username"
  },
  {
    id: "2",
    title: "Create your first campaign",
    description: "Publish a testing campaign and start getting testers for your app.",
    action: "Create campaign",
    link: "/create"
  },
  {
    id: "3",
    title: "Join a campaign as a tester",
    description: "Test another developer's app and earn credits in return.",
    action: "Browse Campaign",
    link: "/join"
  }
] as const