import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Services />
        <SelectedProjects />
        <FeaturedProject />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}