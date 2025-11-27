import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 dark:bg-dark-bg min-h-screen text-slate-900 dark:text-slate-200 selection:bg-blue-500/30 transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <AIChat />
      
      {/* Background Gradient Mesh Effect */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
         <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
         <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-blue-300/10 dark:bg-blue-900/10 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-purple-300/10 dark:bg-purple-900/10 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
};

export default App;