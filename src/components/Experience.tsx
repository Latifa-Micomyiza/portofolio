import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import SkillsImage from '../assets/skills.png'; // adjust path as needed

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "System Analyst & AI Engineer",
      company: "Digital Heritage Platform",
      period: "2023 - 2024",
      description:
        "Conducted comprehensive system analysis, implemented machine learning models for data processing, and optimized platform performance. Analyzed user behavior patterns and provided data-driven recommendations for system improvements.",
      color: "from-purple-500 to-indigo-500",
      icon: "🧠",
      url: "#",
    },
    {
      title: "Embedded Systems Engineer",
      company: "AgriNExa Project",
      period: "2023 - 2024",
      description:
        "Developed an innovative agri-tech platform combining IoT sensors with mobile applications. Built real-time data processing systems and machine learning models for soil analysis and crop optimization.",
      color: "from-green-500 to-emerald-500",
      icon: "🌱",
      url: "#",
    },
    {
      title: "AI/ML Engineer",
      company: "Rofand Project",
      period: "2023 - 2024",
      description:
        "Designed and implemented AI-powered document recovery system using computer vision and advanced search algorithms. Built intelligent document classification and retrieval mechanisms.",
      color: "from-blue-500 to-cyan-500",
      icon: "🔍",
      url: "#",
    },
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {experiences.map((exp, index) => (
            <a
              key={index}
              href={exp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-r ${exp.color} flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform`}
              >
                <span>{exp.icon}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {exp.title}
              </h3>

              <p className="text-purple-600 dark:text-purple-400 font-semibold mb-1">
                {exp.company}
              </p>

              <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
                {exp.period}
              </p>

              <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>

              <div className="flex items-center justify-between">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
