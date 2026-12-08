
import { Navbar } from "./components/layout/navbar";
import { Footer } from "./components/layout/footer";
import { Hero } from "./features/home/hero";
import { ProjectGrid } from "./features/projects/project-grid";
import { ContactSection } from "./features/contact/contact-section";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div id="about" className="container-width border-t border-white/10 py-16 sm:py-20">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">
            A little about me
          </p>
          <h2 className="max-w-4xl font-display text-3xl font-medium leading-relaxed tracking-tight sm:text-5xl">
            I enjoy turning ideas into useful digital products, exploring
            technologies and building experiences that solve real problems.
          </h2>
        </div>
        <ProjectGrid />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
