import { FAQItem } from "../types";

export const mockFAQs: FAQItem[] = [
  {
    id: '1',
    question: 'How do I earn credits?',
    answer: 'You earn credits by testing other developers\' apps. Complete the testing requirements and submit feedback to receive credits per tester slot filled.',
  },
  {
    id: '2',
    question: 'How many credits do I need to create a campaign?',
    answer: 'Credits needed depend on your reward per tester and number of testers required. You can set these values when creating a campaign, and credits are reserved on publish.',
  },
  {
    id: '3',
    question: 'How does Google Play closed testing work?',
    answer: 'Google Play requires at least 12 opt-in testers actively using your app for 14 days before you can publish to production. Testas helps you meet this requirement faster.',
  },
  {
    id: '4',
    question: 'What happens if a tester submits bad feedback?',
    answer: 'You review and approve all submissions before credits are released. If feedback doesn\'t meet your requirements, you can decline it and the slot reopens for another tester.',
  },
]