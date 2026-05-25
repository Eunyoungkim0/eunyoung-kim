import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Hobbies from "@/components/Hobbies";
import CoverLetter from "@/components/CoverLetter";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
<Hobbies />
        <CoverLetter />
        <Contact />
      </main>
      <footer className="border-t border-[#30363d] py-6 text-center font-mono text-xs text-[#8b949e]">
        <span className="text-[#58a6ff]">&lt;</span>
        EK
        <span className="text-[#58a6ff]"> /&gt;</span>
        {" · "}Built with Next.js + Tailwind
        {" · "}
        <a
          href="https://github.com/Eunyoungkim0/eunyoung-kim"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#58a6ff] transition-colors"
        >
          Source
        </a>
      </footer>
    </>
  );
}
