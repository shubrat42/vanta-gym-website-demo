import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Categories from './components/Categories';
import Showcase from './components/Showcase';
import Equipment from './components/Equipment';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [filter, setFilter] = useState('all');
  const [inquiry, setInquiry] = useState(null);

  const browse = useCallback((category) => {
    setFilter(category);
    document.getElementById('equipment')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const startInquiry = useCallback((name) => {
    setInquiry({ name, nonce: Date.now() });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <a className="sr-only" href="#about">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Categories onCategory={browse} />
        <Showcase onExplore={browse} />
        <Equipment filter={filter} onFilter={setFilter} onInquiry={startInquiry} />
        <Services />
        <Contact inquiry={inquiry} />
      </main>
      <Footer />
    </>
  );
}
