import Contact from "@/Components/Front/Contact";
import Experience from "@/Components/Front/Experience";
import Footer from "@/Components/Front/Footer";
import Hero from "@/Components/Front/Hero";
import Navbar from "@/Components/Front/Navbar";
import Work from "@/Components/Front/Work";
import SkillfulPersonas from "@/Components/Test";
import DailRing from "@/Components/Visual/DailRing";
import Proj1 from "@/Components/Visual/Webtechlogo-svg/Proj1";


export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-stone-900 text-white dark:bg-black">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full rounded-b-2xl border-b-2 border-slate-500">
        <Navbar />
      </header>

      {/* Main Content */}
      <main className="flex flex-col">
        {/* Hero / Spotlight Section */}
        <section id="Spotlight" className="w-full">
          <Hero />
        </section>

        {/* Work / Projects Section */}
        <section id="Work" className="w-full relative top-30">
          <Work />
        </section>

        {/* Experience / Details Section */}
        <section id="Details" className="w-full relative">
          <Experience />
        </section>

        {/* Contact Section */}
        <section id="Contact" className="w-full">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full mt-48">
        <Footer />
      
      </footer>
      {/* <div className="w-screen grid grid-cols-2">
        <SkillfulPersonas/>
      </div> */}
     
    </div>
  );
}