/** Sources for the permanent eruption ranges and tooth-form claims in teeth.json, shared by translations. */
const pubmed = (title: string, id: string) => ({ title, url: `https://pubmed.ncbi.nlm.nih.gov/${id}/` });

/** The ranges themselves; `ERUPTION_YEARS` in src/anatomy/development.ts uses the same chart. */
export const AAPD_GROWTH = { title: 'AAPD · Dental Growth and Development (2025)', url: 'https://www.aapd.org/globalassets/media/policies_guidelines/r_dentalgrowth25.pdf' };
const EMERGENCE = pubmed('Šindelářová et al. 2017: Standards for permanent tooth emergence', '29187175');
const LATE_THIRD_MOLARS = [
  pubmed('Ventä et al. 1999: Third molars in adults during 12 years', '10199489'),
  pubmed('Kruger et al. 2001: Third molar outcomes from age 18 to 26', '11505260'),
];
const LATERAL_INCISOR_FORM = pubmed('Fekonja 2022: Morphological diversity of maxillary lateral incisors', '36428818');

/** Sources for a `tooth:<type>:<arch>` content key; none for other keys. */
export function eruptionReferences(key: string): { title: string; url: string }[] {
  if (!key.startsWith('tooth:')) return [];
  if (key.startsWith('tooth:third-molar:')) return [AAPD_GROWTH, ...LATE_THIRD_MOLARS];
  return [AAPD_GROWTH, EMERGENCE, ...(key === 'tooth:lateral-incisor:maxillary' ? [LATERAL_INCISOR_FORM] : [])];
}
