import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { BackToTop } from '@/components/BackToTop';
import { Footer } from '@/components/Footer';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Projects } from '@/sections/Projects';
import { Skills } from '@/sections/Skills';
import { ProblemSolving } from '@/sections/ProblemSolving';
import { Hackathons } from '@/sections/Hackathons';
import { BeyondCode } from '@/sections/BeyondCode';
import { Credentials } from '@/sections/Credentials';
import { Contact } from '@/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-forest-900 text-ink">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <ProblemSolving />
        <Hackathons />
        <BeyondCode />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
