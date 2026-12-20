import { site, profile, experience, education, projects, skills, learning } from '../../../data/profile';

// Lo que devuelve cada endpoint. Se generan al compilar: son ficheros JSON estáticos que Caddy sirve en /api/v1/<nombre>.
export const endpoints = {
  profile: () => ({ ...profile, email: site.email, github: site.github, linkedin: site.linkedin, web: site.url, studio: site.studio }),
  experience: () => ({ experience, education }),
  projects: () => projects.map(({ slug, ...rest }) => ({ slug, ...rest, page: `${site.url}/proyectos/${slug}/` })),
  stack: () => ({ skills, learning }),
};

export const json = (data: unknown) =>
  new Response(JSON.stringify({ data, meta: { version: 'v1', source: site.url } }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
