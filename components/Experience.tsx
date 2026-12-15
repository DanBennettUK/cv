import { experienceOrder, kraftonContext, titles } from '@/lib/data';
import Bullets from './Bullets';
import Section from './ui/section';
export default function Experience() {
  return (
    <Section id="experience" headingId="experience-heading" title="Experience">
      {experienceOrder.map((job) =>
        job === 'KRAFTON' ? (
          <article key={job}>
            <div className="row">
              <h3>KRAFTON</h3>
              <span>December 2020 to present</span>
            </div>
            <p className="context">{kraftonContext}</p>
            {titles.map((role) => (
              <div key={role.title}>
                <div className="row">
                  <h4>{role.title}</h4>
                  <span>{role.dates}</span>
                </div>
                {role.clusters.map((group) => (
                  <div key={group.title}>
                    {group.title && <h5>{group.title}</h5>}
                    <Bullets items={group.bullets} />
                  </div>
                ))}
              </div>
            ))}
          </article>
        ) : (
          <article key={job.company}>
            <div className="row">
              <h3>{job.company}</h3>
              <span>{job.dates}</span>
            </div>
            <h4>{job.role}</h4>
            <p className="context">{job.context}</p>
            <Bullets items={job.bullets} />
          </article>
        ),
      )}
    </Section>
  );
}
