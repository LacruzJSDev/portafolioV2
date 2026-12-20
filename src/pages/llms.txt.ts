import { site, profile, experience, education, projects, skills } from '../data/profile';
import { abs } from '../lib';

// /llms.txt: el CV en Markdown para asistentes de IA, generado de los mismos datos que la web.
export const GET = () => {
  const md = `# ${profile.name}

> ${profile.role} en ${profile.location}. ${profile.summary}

Contacto: ${site.email} · GitHub: ${site.github} · LinkedIn: ${site.linkedin} · Estudio: ${site.studio}

## Experiencia

${experience.map((j) => `- **${j.role}, ${j.org}** (${j.period}): ${j.summary}${j.points.length ? '\n' + j.points.map((p) => `  - ${p}`).join('\n') : ''}`).join('\n')}

## Proyectos

${projects.map((p) => `- [${p.name}](${abs(`/proyectos/${p.slug}/`)}): ${p.tagline} Tecnología: ${p.stack.join(', ')}.`).join('\n')}

## Stack

${skills.map((g) => `- ${g.name}: ${g.items.join(', ')}`).join('\n')}

## Formación

${education.map((e) => `- ${e.title}, ${e.org} (${e.period})`).join('\n')}

## Idiomas

${profile.languages.map((l) => `- ${l.name}: ${l.level}`).join('\n')}

## Datos en JSON

- ${abs('/api/v1/profile')}
`;
  return new Response(md, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
