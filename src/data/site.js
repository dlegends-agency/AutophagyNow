// Edit these values to rebrand or repoint the site.
export const SITE = {
  name: 'AutophagyNow',
  tagline: 'The health, fasting and autophagy directory',
  // Set to the live domain (e.g. 'https://example.com') to get canonical tags and sitemap.xml on build.
  // Set your domain here, or as SITE_URL at build time. Vercel and Netlify addresses are picked up automatically.
  url: __SITE_URL__ || 'https://www.autophagynow.com',
  main: 'https://autophagytools.com',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.digitallegends.autophagyplatform',
  appStore: 'https://apps.apple.com/ph/app/autophagy-fasting-tracker/id6747587753',
  contact: 'https://autophagytools.com/contact-us',
  social: [
    ['Facebook', 'https://www.facebook.com/autophagyfasttrack'],
    ['Instagram', 'https://www.instagram.com/autophagyfasttrack/'],
    ['X', 'https://x.com/autophagyfast'],
    ['TikTok', 'https://www.tiktok.com/@autophagyfasttrack'],
    ['YouTube', 'https://www.youtube.com/@AutophagyFastTrack'],
  ],
}

export const CATEGORIES = [
  { slug: 'beginners', name: 'Beginners', emoji: '🌱', blurb: 'Start fasting safely, one step at a time.', gradient: 'from-emerald-400 to-teal-600' },
  { slug: 'fasting', name: 'Fasting', emoji: '⏱️', blurb: 'Schedules, methods and daily practice.', gradient: 'from-violet-500 to-indigo-600' },
  { slug: 'autophagy', name: 'Autophagy', emoji: '🧬', blurb: 'The cellular clean-up process, explained.', gradient: 'from-fuchsia-500 to-purple-700' },
  { slug: 'nutrition', name: 'Nutrition', emoji: '🥗', blurb: 'What to eat in your eating window.', gradient: 'from-amber-400 to-orange-600' },
  { slug: 'wellness', name: 'Wellness', emoji: '🌙', blurb: 'Sleep, movement and stress.', gradient: 'from-sky-400 to-blue-600' },
  { slug: 'safety', name: 'Safety', emoji: '🛡️', blurb: 'Who should not fast, and warning signs.', gradient: 'from-rose-400 to-pink-600' },
  { slug: 'metabolic-health', name: 'Metabolic Health', emoji: '🩺', blurb: 'Blood sugar, blood pressure and cholesterol.', gradient: 'from-teal-400 to-cyan-700' },
  { slug: 'weight', name: 'Weight Management', emoji: '⚖️', blurb: 'Sustainable, evidence-based weight change.', gradient: 'from-lime-400 to-emerald-600' },
  { slug: 'sleep', name: 'Sleep', emoji: '😴', blurb: 'Rest, body clocks and meal timing.', gradient: 'from-indigo-400 to-slate-700' },
  { slug: 'exercise', name: 'Exercise', emoji: '🏃', blurb: 'Training well, fasted or fed.', gradient: 'from-orange-400 to-red-600' },
  { slug: 'ageing', name: 'Healthy Ageing', emoji: '🌿', blurb: 'Staying strong and well for longer.', gradient: 'from-green-400 to-teal-700' },
  { slug: 'research', name: 'Research', emoji: '🔬', blurb: 'What the evidence does and does not show.', gradient: 'from-cyan-400 to-violet-600' },
]
