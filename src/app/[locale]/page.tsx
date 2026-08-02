import {Hero} from '@/components/hero/Hero';
import {About} from '@/components/about/About';
import {Skills} from '@/components/skills/Skills';
import {Experience} from '@/components/experience/Experience';
import {Projects} from '@/components/projects/Projects';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
    </main>
  );
}
