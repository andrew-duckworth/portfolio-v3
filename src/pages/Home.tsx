import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { FeaturedWork } from '../sections/FeaturedWork';
import { HowIBuild } from '../sections/HowIBuild';
import { Stack } from '../sections/Stack';
import { Path } from '../sections/Path';
import { Contact } from '../sections/Contact';

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedWork />
      <HowIBuild />
      <Stack />
      <Path />
      <Contact />
    </>
  );
}
