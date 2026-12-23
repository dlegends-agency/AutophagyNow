import { SITE } from './site'

const r = (name, type, url, desc) => ({ name, type, url, desc })

export const DIRECTORY = [
  r('Autophagy FastTrack', 'Our apps', SITE.main, 'Our fasting tracker built around autophagy estimates.'),
  r('Fasting Support Group', 'Community', 'https://www.facebook.com/groups/autophagyfastingsupport', 'Our Facebook group for people who fast.'),
  r('PubMed', 'Research', 'https://pubmed.ncbi.nlm.nih.gov/', 'Search biomedical research abstracts.'),
  r('ClinicalTrials.gov', 'Research', 'https://clinicaltrials.gov/', 'Registry of clinical studies, including fasting trials.'),
  r('Cochrane Library', 'Research', 'https://www.cochranelibrary.com/', 'Systematic reviews of health evidence.'),
  r('Nobel Prize 2016: Autophagy', 'Research', 'https://www.nobelprize.org/prizes/medicine/2016/summary/', 'The award for discoveries about autophagy.'),
  r('MedlinePlus', 'Health information', 'https://medlineplus.gov/', 'Plain-language health topics from the US National Library of Medicine.'),
  r('NHS', 'Health information', 'https://www.nhs.uk/', 'UK National Health Service guidance.'),
  r('National Institute on Aging', 'Health information', 'https://www.nia.nih.gov/', 'Research-based information on ageing, including fasting.'),
  r('NIDDK', 'Health information', 'https://www.niddk.nih.gov/', 'Diabetes, digestion and weight management information.'),
  r('The Nutrition Source', 'Nutrition', 'https://nutritionsource.hsph.harvard.edu/', 'Nutrition guidance from Harvard T.H. Chan School of Public Health.'),
  r('USDA FoodData Central', 'Nutrition', 'https://fdc.nal.usda.gov/', 'Nutrient data for thousands of foods.'),
  r('NIH Office of Dietary Supplements', 'Nutrition', 'https://ods.od.nih.gov/', 'Fact sheets on vitamins and minerals.'),
  r('American Diabetes Association', 'Support & safety', 'https://diabetes.org/', 'Diabetes information and support.'),
  r('Beat', 'Support & safety', 'https://www.beateatingdisorders.org.uk/', 'UK eating disorder charity.'),
  r('National Alliance for Eating Disorders', 'Support & safety', 'https://www.allianceforeatingdisorders.com/', 'US eating disorder support and referrals.'),
]
