import { selectedWork } from '@/lib/data';
import Section from '@/components/ui/section';

export default function ImpactHighlights() {
  return (
    <Section id="impact" headingId="impact-heading" title="Selected work">
      <div className="space-y-8">
        {selectedWork.map((highlight) => (
          <article key={highlight.title} className="grid gap-3 md:grid-cols-[13rem_1fr] md:gap-8">
            <h3 className="text-lg font-semibold leading-snug">{highlight.title}</h3>
            <div className="space-y-3">
              {highlight.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
