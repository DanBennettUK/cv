import { capabilityGroups, education, furze, publicRepos } from '@/lib/data';
import Section from './ui/section';
export default function AIAndSystems() {
  return (
    <>
      <Section id="skills" headingId="skills-heading" title="Skills">
        {capabilityGroups.map(([name, text]) => (
          <p key={name}>
            <strong>{name}: </strong>
            {text}
          </p>
        ))}
        <p>
          <strong>Education: </strong>
          {education}
        </p>
      </Section>
      <Section id="ai-systems" headingId="ai-systems-heading" title="AI and tools">
        <p>{furze}</p>
        {publicRepos.map((repo) => (
          <p key={repo.name}>
            <a href={repo.url}>{repo.name}</a> {repo.description}
          </p>
        ))}
      </Section>
    </>
  );
}
