import { Section } from '../components/Section';
import { TextReveal } from '../components/TextReveal';

export function FitnessLog() {
  return (
    <Section id="fitness-log" index="02" label="Log" className="fitness-log">
      <TextReveal as="h1" className="section__title">
        Log entry, coming soon.
      </TextReveal>
      <p className="section__lede section__placeholder">
        This will be an auth-gated form for recording lifts and runs.
      </p>
    </Section>
  );
}
