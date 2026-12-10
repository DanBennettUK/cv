import { aiMethod, capabilityGroups, publicRepos } from '@/lib/data';
import Section from '@/components/ui/section';

export default function AIAndSystems() {
  return (
    <>
      <Section id="skills" headingId="skills-heading" title="Skills">
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          {capabilityGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-base font-semibold leading-snug">{group.title}</h3>
              <ul className="mt-2 list-disc space-y-1.5 ps-5">
                {group.items.map((item) => (
                  <li key={item} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="ai-systems" headingId="ai-systems-heading" title="AI and tools">
        <p className="max-w-[68ch] leading-relaxed">{aiMethod}</p>
        <ul className="mt-5 max-w-[68ch] space-y-5">
          {publicRepos.map((repo) => (
            <li key={repo.url}>
              <a href={repo.url} className="font-semibold text-accent hover:underline">{repo.name}</a>
              <span className="mt-0.5 block text-sm text-muted-foreground">{repo.url}</span>
              <span className="mt-1 block leading-relaxed">{repo.description}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
