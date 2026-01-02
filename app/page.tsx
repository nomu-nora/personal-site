import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Simulator from "@/components/sections/simulator";
import FeaturedProjects from "@/components/sections/featured-projects";
import CTA from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Simulator />
      <FeaturedProjects />
      <CTA />
    </>
  );
}
