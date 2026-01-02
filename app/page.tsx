import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Simulator from "@/components/sections/simulator";
import FeaturedProjects from "@/components/sections/featured-projects";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <FeaturedProjects />
      <Simulator />
      <Contact />
    </>
  );
}
