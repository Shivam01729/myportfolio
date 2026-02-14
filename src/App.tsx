import { useState } from 'react';
import { SpaceBackground } from './components/SpaceBackground';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

function App() {
    useTheme(); // Initialize theme
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <div className="min-h-screen text-slate-900 dark:text-slate-50 relative overflow-x-hidden">
            <SpaceBackground />
            <Navbar />

            <main className="relative z-0">
                <Hero onContactClick={() => setIsContactOpen(true)} />
                <Experience />
                <Projects />
                <Skills />
            </main>

            <Footer />
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </div>
    );
}

export default App;
