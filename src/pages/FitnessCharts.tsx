import { Section } from '../components/Section';
import { TextReveal } from '../components/TextReveal';

export function FitnessCharts() {
  return (
    <Section id="fitness" index="01" label="Fitness" className="fitness-charts">
      <TextReveal as="h1" className="section__title">
        Charts, coming soon.
      </TextReveal>
      <p className="section__lede section__placeholder">
        Lift and run data will surface here, read straight from Supabase.
      </p>
    </Section>
  );
}
