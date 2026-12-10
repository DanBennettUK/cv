import { impactHighlights } from '@/lib/data';
import Section from '@/components/ui/section';

export default function ImpactHighlights() {
  return (
    <Section id="impact" headingId="impact-heading" title="Current work">
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
        {impactHighlights.map((highlight) => (
          <div key={highlight.title}>
            <h3 className="text-base font-semibold leading-snug">{highlight.title}</h3>
            <p className="mt-2 leading-relaxed">{highlight.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
