import React from 'react';
import { ThemeProvider } from './components/ThemeContext';
import AnimatedBackground from './components/AnimatedBackground';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-[#11071F] dark:via-gray-800 dark:to-gray-900 transition-all duration-500 ease-in-out">
        <AnimatedBackground />
        <Navigation />
        
        <main className="relative z-10">
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        
        {/* Footer */}
        <footer className="relative z-10 py-8 border-t border-gray-200/50 dark:border-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-gray-600 dark:text-gray-400">
              <p>&copy; 2024 Latifa Micomyiza. All rights reserved.</p>
             
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;