import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DEVELOPMENT_TEETH, ERUPTION_YEARS, developmentId } from '../anatomy/development';
import { Registry } from '../anatomy/registry';
import type { Manifest } from '../anatomy/types';
import { LANGS } from '../i18n/lang';
import { CONTENT, resolveContent } from './content';

const registry = new Registry(JSON.parse(readFileSync('public/models/manifest.json', 'utf8')) as Manifest);
/** "About 5.5–7 years" / "Cirka 5,5–7 år" → [5.5, 7] */
const years = (text: string) => (text.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => Number(n.replace(',', '.')));
const urls = (id: string) => resolveContent(registry, id, 'en').sources.map((s) => s.url);

describe('permanent tooth eruption ages', () => {
  it('match the ranges that drive the growth timeline, in every language', () => {
    for (const lang of LANGS) for (const t of DEVELOPMENT_TEETH.filter((d) => d.dentition === 'permanent')) {
      const key = `tooth:${t.type}:${t.arch}`;
      expect(years(CONTENT[lang][key].eruption!), `${lang}: ${key}`).toEqual(ERUPTION_YEARS[t.arch][t.fdi % 10 - 1]);
    }
  });

  it('give third molars, which are not in the growth timeline, the AAPD range in every language', () => {
    for (const lang of LANGS) for (const arch of ['maxillary', 'mandibular']) {
      expect(years(CONTENT[lang][`tooth:third-molar:${arch}`].eruption!), `${lang}: ${arch}`).toEqual([17, 30]);
    }
  });

  it('cite the AAPD chart and PubMed studies, without repeating a source in the growth view', () => {
    const aapd = expect.stringContaining('r_dentalgrowth25.pdf') as string;
    expect(urls('tooth-43')).toEqual(expect.arrayContaining([aapd, 'https://pubmed.ncbi.nlm.nih.gov/29187175/']));
    expect(urls('tooth-48')).toEqual(expect.arrayContaining([aapd, 'https://pubmed.ncbi.nlm.nih.gov/10199489/', 'https://pubmed.ncbi.nlm.nih.gov/11505260/']));
    const growth = urls(developmentId(43));
    expect(growth).toContain('https://pubmed.ncbi.nlm.nih.gov/29187175/');
    expect(new Set(growth).size).toBe(growth.length);
  });
});

describe('variation in tooth form', () => {
  it('ranks the maxillary lateral incisor after the third molars, with its source', () => {
    const lateral = CONTENT.en['tooth:lateral-incisor:maxillary'] as { anatomy?: string };
    expect(lateral.anatomy).toContain('After the third molars, the maxillary lateral incisor');
    expect(urls('tooth-12')).toContain('https://pubmed.ncbi.nlm.nih.gov/36428818/');
  });
});
