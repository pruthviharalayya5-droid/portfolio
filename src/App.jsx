import ViratAssistant from './components/ViratAssistant';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Highlights from './components/Highlights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Reveal from './components/Reveal';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Reveal variant="left"><About /></Reveal>
        <Reveal variant="right" delay={100}><Skills /></Reveal>
        <Reveal variant="zoom"><Projects /></Reveal>
        <Reveal variant="left" delay={100}><Education /></Reveal>
        <Reveal variant="right"><Highlights /></Reveal>
        <Reveal variant="zoom"><Contact /></Reveal>
      </main>
      <Footer />
      <ViratAssistant />
    </div>
  );
}

export default App;
