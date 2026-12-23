import { SITE } from './site'

// Add new tools here. `to` = page on this site, `href` = external link, neither = "coming soon".
export const TOOLS = [
  { slug: 'fasting-tracker-app', name: 'Autophagy FastTrack App', icon: 'Smartphone', group: 'Apps', featured: true, desc: 'Fasting timer, autophagy estimates, schedules, reminders and tracking. Free to download, with Premium options.', href: SITE.main },
  { slug: 'autophagy-calculator', name: 'Autophagy Calculator', icon: 'Dna', group: 'Calculators', desc: 'Estimate when autophagy may begin, based on your details.', href: `${SITE.main}/autophagy-calculator` },
  { slug: 'schedule-generator', name: 'Fasting Schedule Generator', icon: 'CalendarDays', group: 'Planners', desc: 'Create a step-by-step fasting plan around your day.', href: `${SITE.main}/fasting-schedule-generator` },
  { slug: 'fasting-timer', name: 'Fasting Timer', icon: 'Timer', group: 'Trackers', desc: 'A simple live timer that stays in this browser.', to: '/tools/fasting-timer' },
  { slug: 'eating-window', name: 'Eating Window Planner', icon: 'Clock', group: 'Planners', desc: 'Pick a method and first meal to see your schedule.', to: '/tools/eating-window' },
  { slug: 'bmi-calculator', name: 'BMI Calculator', icon: 'Scale', group: 'Calculators', desc: 'Adult body mass index in metric or imperial.', to: '/tools/bmi-calculator' },
  { slug: 'meal-planner', name: 'Refeed Meal Planner', icon: 'Salad', group: 'Planners', desc: 'Ideas for gentle, balanced meals after a fast.' },
  { slug: 'habit-tracker', name: 'Healthy Habit Tracker', icon: 'ListChecks', group: 'Trackers', desc: 'Track sleep, water and movement alongside fasting.' },
]
