// Contextual internal links. Shared by the article renderer and the build (which derives backlinks).
// Add a row to link a phrase wherever it appears: ['phrase', 'article-slug'].
export const LINKS = `
autophagy=what-is-autophagy; mitophagy=mitophagy-explained; lysosome=lysosomes-explained; autophagosome=autophagosome-explained; mTOR=mtor-and-ampk; spermidine=spermidine-and-autophagy
intermittent fasting=how-to-start-intermittent-fasting; 16:8=16-8-fasting-guide; 14:10=14-10-fasting-guide; 12:12=12-12-fasting-guide; 18:6=18-6-fasting-guide; 5:2=5-2-diet-explained; alternate day fasting=alternate-day-fasting; one meal a day=omad-one-meal-a-day; eating window=choosing-fasting-hours; water fasting=water-fasting-risks; dry fast=dry-fasting-dangers; refeeding=safe-refeeding-signs; long fast=extended-fasting-risks
warning sign=fasting-warning-signs; eating disorder=eating-disorder-warning-signs; breaking a fast=breaking-a-fast; black coffee=coffee-and-fasting; herbal tea=fasting-herbal-tea; sweetener=fasting-sweeteners; bone broth=fasting-bone-broth; electrolyte=hydration-and-electrolytes; headache=common-first-week-headaches; hunger=hunger-while-fasting; night eating=night-snacking; snacking=snacking-habits-weight; breakfast=breakfast-skipping
diabetes=type-2-diabetes-and-fasting; prediabetes=prediabetes-lifestyle; blood sugar=blood-sugar-basics; insulin resistance=insulin-sensitivity-explained; HbA1c=hba1c-explained; blood pressure=blood-pressure-and-lifestyle; cholesterol=cholesterol-basics; triglycerides=triglycerides-explained; metabolic syndrome=metabolic-syndrome; fatty liver=fatty-liver-lifestyle; uric acid=uric-acid-explained; gout=fasting-and-gout; gallstones=fasting-and-gallstones; migraine=fasting-and-migraine; reflux=fasting-and-acid-reflux; heartburn=reflux-at-night; kidney disease=fasting-and-kidney-disease; thyroid=fasting-and-thyroid; waist=waist-size-and-health; medicines=fasting-and-medications
protein=protein-and-fasting; fibre=fibre-and-fasting; whole grains=whole-grains-guide; beans=legumes-guide; lentils=legumes-guide; vegetables=vegetables-more; fruit=fruit-and-fasting; healthy fats=healthy-fats-guide; added sugar=added-sugar-guide; salt=salt-reduction-tips; calcium=calcium-foods; iron=iron-foods; magnesium=magnesium-foods; potassium=potassium-foods; vitamin B12=vitamin-b12-basics; omega-3=omega-3-foods; supplements=supplement-safety; alcohol=alcohol-and-fasting; sugary drinks=sugar-sweetened-drinks; food label=reading-food-labels; ultra-processed=ultra-processed-foods
insomnia=insomnia-basics; sleep apnoea=sleep-apnoea-signs; restless legs=restless-legs; caffeine=caffeine-and-sleep; jet lag=jet-lag-basics; shift work=shift-work-and-meals; nap=naps-guide; bedtime=evening-routine; sleep=better-sleep-habits
strength training=strength-training-beginners; resistance bands=resistance-bands-workout; walking=walking-for-health; after meals=walking-after-meals; yoga=yoga-for-beginners; running=starting-running; swimming=swimming-for-health; cycling=cycling-basics; stretching=stretching-and-mobility; balance=balance-exercises; exercise=exercise-while-fasting; muscle=muscle-and-ageing; bone=bone-health-basics; falls=falls-prevention; frailty=frailty-explained
stress=stress-and-appetite; meditation=meditation-basics; loneliness=social-connection-and-health; mindful=mindful-eating; emotional eating=emotional-eating; portion=portion-sizes; calorie deficit=calorie-deficit-explained; plateau=weight-loss-plateau; weight loss=fasting-and-weight-loss-evidence
randomised trial=what-is-a-randomised-trial; meta-analysis=what-is-meta-analysis; systematic review=systematic-review-explained; observational=observational-studies; animal studies=animal-vs-human-studies; placebo=placebo-and-expectation; relative risk=relative-vs-absolute-risk
`.trim().split(/[;\n]+/).map((pair) => pair.trim().split('='))
  .sort((a, b) => b[0].length - a[0].length) // longest phrase wins, so "insulin resistance" beats shorter matches

const MAX = 6
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Links the first mention of each topic in paragraphs and list items. Headings and existing links are left alone.
export function linkify(html, slug) {
  const used = new Set([slug])
  let count = 0
  let inside = 0
  let inLink = 0
  return html.split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith('<')) {
      if (/^<(p|li)[\s>]/.test(part)) inside++
      else if (/^<\/(p|li)>/.test(part)) inside--
      else if (/^<(a|sup)[\s>]/.test(part)) inLink++
      else if (/^<\/(a|sup)>/.test(part)) inLink--
      return part
    }
    if (!inside || inLink) return part
    const found = []
    for (const [phrase, target] of LINKS) {
      if (count >= MAX) break
      if (used.has(target)) continue
      const m = new RegExp(`(?<![\\w-])${escape(phrase)}(?:s|es)?(?![\\w-])`, 'i').exec(part)
      if (!m || found.some((f) => m.index < f.end && m.index + m[0].length > f.start)) continue
      found.push({ start: m.index, end: m.index + m[0].length, target })
      used.add(target)
      count++
    }
    return found.sort((a, b) => b.start - a.start)
      .reduce((text, f) => `${text.slice(0, f.start)}<a href="/blog/${f.target}">${text.slice(f.start, f.end)}</a>${text.slice(f.end)}`, part)
  }).join('')
}
