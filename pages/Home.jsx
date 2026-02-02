import { Hero } from '../components/sections/Hero';
import { Categories } from '../components/sections/Categories';
import { ParallaxSection } from '../components/sections/ParallaxSection';
import { SocialStrip } from '../components/sections/SocialStrip';
import { Features } from '../components/sections/Features';
import { Testimonials } from '../components/sections/Testimonials';
import { Contact } from '../components/sections/Contact';

export const Home = () => {
  return (
    <main>
      <Hero />
      <Categories />
      <ParallaxSection />
      <SocialStrip />
      <Features />
      <Testimonials />
      <Contact />
    </main>
  );
};
