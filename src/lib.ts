import { site, profile, experience, education, skills } from './data/profile';

export const abs = (path: string) => new URL(path, site.url).href;

export const ID = {
  person: `${site.url}/#persona`,
  website: `${site.url}/#web`,
} as const;

/** Persona en JSON-LD: quién es, dónde trabaja, qué sabe y dónde más está (sameAs). La comparten todas las páginas. */
export const personJsonLd = () => ({
  '@type': 'Person',
  '@id': ID.person,
  name: profile.name,
  alternateName: profile.shortName,
  jobTitle: profile.role,
  description: profile.summary,
  url: abs('/'),
  image: abs('/og-image.png'),
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressCountry: 'ES' },
  worksFor: experience.filter((j) => !j.end).map((j) => ({ '@type': 'Organization', name: j.org })),
  alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.org })),
  knowsAbout: skills.flatMap((g) => g.items),
  knowsLanguage: profile.languages.map((l) => l.name),
  sameAs: [site.github, site.linkedin, site.studio],
});
