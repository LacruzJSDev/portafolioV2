import { site, apiBase } from "@/lib/site";
import { profile, projects, deploys, dependencies, dependencyGroups } from "@/data/profile";

// /llms.txt: el CV en Markdown para asistentes de IA, generado de los mismos datos que la web y la API.
export const dynamic = "force-static";

export function GET() {
  const md = `# ${profile.name}

> ${profile.role} en ${profile.location}. ${profile.summary}

Contacto: ${site.email} · GitHub: ${site.github} · LinkedIn: ${site.linkedin} · Estudio: ${site.studio}

## Experiencia y formación

${deploys
  .filter((d) => d.kind !== "wip")
  .map((d) => `- **${d.title}${d.org ? `, ${d.org}` : ""}** (${d.period}): ${d.summary}\n${d.changes.map((c) => `  - ${c}`).join("\n")}`)
  .join("\n")}

## Proyectos

${projects
  .map((p) => `- [${p.name}](${site.url}/proyectos/${p.slug}/): ${p.tagline} ${p.role}. Tecnología: ${p.stack.join(", ")}.`)
  .join("\n")}

## Stack

${dependencyGroups.map((g) => `- ${g}: ${dependencies.filter((d) => d.group === g).map((d) => d.name).join(", ")}`).join("\n")}

## Cómo trabajo

${profile.principles.map((p) => `- ${p}`).join("\n")}

## Idiomas

${profile.languages.map((l) => `- ${l.name}: ${l.level}`).join("\n")}

## Datos en JSON

- ${site.url}${apiBase}/profile
- ${site.url}${apiBase}/projects
`;
  return new Response(md, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
