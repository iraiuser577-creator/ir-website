import { Hero } from '../components/Hero';
import { Clients } from '../components/Clients';
import { Studio } from '../components/Studio';
import { Leadership } from '../components/Leadership';
import { Services } from '../components/Services';
import { Featured } from '../components/Featured';
import { ProjectsGrid } from '../components/ProjectsGrid';
import { Stats } from '../components/Stats';
import { News } from '../components/News';
import { Careers } from '../components/Careers';
import { Contact } from '../components/Contact';

export function Home() {
  return (
    <>
      <Hero />
      <Studio />
      <Leadership />
      <Services />
      <Featured />
      <ProjectsGrid />
      <Stats />
      <Careers />
      <News />
      <Clients />
      <Contact />
    </>
  );
}
