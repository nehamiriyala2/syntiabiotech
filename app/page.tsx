import Seam from '@/components/Seam';
import Hero from '@/components/hero/Hero';
import Categories from '@/components/home/Categories';
import ContactCall from '@/components/home/ContactCall';
import Industries from '@/components/home/Industries';
import Intro from '@/components/home/Intro';
import StrainTeaser from '@/components/home/StrainTeaser';
import Strengths from '@/components/home/Strengths';

export default function Home() {
  return (
    <main>
      <Hero />
      <Seam from="wine" to="warm" />
      <Intro />
      <Seam from="warm" to="wine" />
      <Industries />
      <Seam from="wine" to="warm" />
      <Strengths />
      <Seam from="warm" to="sand" />
      <Categories />
      <Seam from="sand" to="wine" />
      <StrainTeaser />
      <Seam from="wine" to="warm" />
      <ContactCall />
      <Seam from="warm" to="wine" />
    </main>
  );
}
