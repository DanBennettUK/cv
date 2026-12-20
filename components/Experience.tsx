import { Experience } from '@/lib/types';
import ReactMarkdown from 'react-markdown';
import Section from '@/components/ui/section';

interface ExperienceProps {
  experiences: Experience[];
}

const roleAnchor: Record<string, string> = {
  KRAFTON: 'current-role',
  'APT Solutions': 'earlier-employment',
  'PUBG Reddit (r/PUBATTLEGROUNDS)': 'community',
};

export default function ExperienceSection({ experiences }: ExperienceProps) {
  if (experiences.length === 0) return null;

  return (
    <Section
      id="experience"
      headingId="experience-heading"
      title="Experience"
      intro="Employment and community work, most recent first."
    >
      <div className="divide-y divide-border">
        {experiences.map((experience) => (
          <ExperienceItem key={experience.company} experience={experience} />
        ))}
      </div>
    </Section>
  );
}

function ExperienceItem({ experience }: { experience: Experience }) {
  const { company, link, job_title, dates, concurrentWith } = experience;
  const anchor = roleAnchor[company];
  const detailedRoles = experience.titles?.some((role) => role.clusters?.length);
  const description = detailedRoles ? '' : experience.description;
  const clusters = detailedRoles ? undefined : experience.clusters;

  return (
    <article id={anchor} className="py-7 first:pt-2 last:pb-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg font-semibold leading-snug">
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              {company}
            </a>
          ) : (
            company
          )}
        </h3>
        <p className="text-sm tabular-nums text-muted-foreground sm:text-right">{dates}</p>
      </div>

      {experience.titles && experience.titles.length > 0 ? (
        <div className="mt-3 space-y-7">
          {experience.titles.map((item) => (
            <div key={item.title}>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h4 className="font-semibold text-accent">{item.title}</h4>
                <span className="text-sm tabular-nums text-muted-foreground">{item.dates}</span>
              </div>
              <div className="max-w-[74ch]">
                {item.summary && <p className="mt-2 leading-relaxed">{item.summary}</p>}
                {item.clusters?.map((cluster) => (
                  <div key={cluster.title} className="mt-5">
                    <h5 className="text-base font-semibold">{cluster.title}</h5>
                    <ul className="mt-2 list-disc space-y-2 ps-5">
                      {cluster.bullets.map((bullet) => (
                        <li key={bullet} className="leading-relaxed">{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-1.5 font-medium text-accent">{job_title}</p>
      )}
      {concurrentWith && <p className="mt-1 text-sm text-muted-foreground">Concurrent with {concurrentWith}</p>}

      <div className="max-w-[74ch]">
        <ReactMarkdown
          components={{
            p: ({ children }) => <p className="mt-3 leading-relaxed">{children}</p>,
            ul: ({ children }) => <ul className="mt-2 list-disc space-y-2 ps-5">{children}</ul>,
            li: ({ children }) => <li className="leading-relaxed">{children}</li>,
            strong: ({ children }) => <strong>{children}</strong>,
          }}
        >
          {description}
        </ReactMarkdown>
      </div>

      {clusters?.map((cluster) => (
        <div key={cluster.title} className="mt-5 max-w-[74ch]">
          <h4 className="text-base font-semibold">{cluster.title}</h4>
          <ul className="mt-2 list-disc space-y-2 ps-5">
            {cluster.bullets.map((bullet) => (
              <li key={bullet} className="leading-relaxed">{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}
