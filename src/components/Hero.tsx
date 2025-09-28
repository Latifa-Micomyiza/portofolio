import React from 'react';
import TypewriterEffect from './TypewriterEffect';
import MehImage from '../assets/meh.png'; // Adjust the path if needed

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="text-center z-10 max-w-4xl mx-auto px-4">
        
        {/* Profile Image */}
        <div className="mb-8">
          <div className="w-64 h-64 mx-auto mb-6 rounded-full overflow-hidden border-4 border-purple-500 shadow-lg">
            <img
              src={MehImage}
              alt="Latifa Micomyiza"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-2 text-lg">
            Hello👋 I Am <span className="text-purple-600 dark:text-purple-400 font-semibold">Latifa Micomyiza</span>
          </p>
        </div>

       

        {/* Typewriter Role */}
        <div className="mb-12">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            I'm a{' '}
            <TypewriterEffect 
              text={["Software Engineer", "AI/ML Engineer", "Embedded Systems Engineer", "System Analyst"]}
              delay={150}
              className="text-purple-600 dark:text-purple-400"
            />
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Currently, <span className="text-purple-600 dark:text-purple-400 font-semibold">Building</span> the{' '}
            <span className="text-blue-600 dark:text-blue-400 font-semibold">Future</span> one line at a{' '}
            <span className="text-purple-600 dark:text-purple-400 font-semibold">Time</span>.
          </p>
        </div>

        {/* Summary */}
        <div className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          <p>
            A passionate software engineer and AI enthusiast recently graduated from Rwanda Coding Academy. 
            I specialize in building intelligent systems that combine IoT, machine learning, and seamless user experiences 
            to solve real-world problems and drive innovation.
          </p>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
