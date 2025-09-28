import React from 'react';
import { Code, Database, Brain, Cpu, Globe, Users } from 'lucide-react';

const Skills: React.FC = () => {
  const technicalSkills = [
    { name: "React.js", level: 90, icon: "⚛️", category: "Frontend" },
    { name: "Next.js", level: 85, icon: "🚀", category: "Frontend" },
    { name: "FastAPI", level: 88, icon: "⚡", category: "Backend" },
    { name: "Django", level: 85, icon: "🐍", category: "Backend" },
    { name: "Node.js", level: 82, icon: "🟢", category: "Backend" },
    { name: "AI Model Training", level: 90, icon: "🧠", category: "AI/ML" },
    { name: "CNN", level: 88, icon: "👁️", category: "AI/ML" },
    { name: "Machine Learning", level: 92, icon: "🤖", category: "AI/ML" },
    { name: "System Analysis", level: 85, icon: "📊", category: "Analysis" },
    { name: "Embedded Systems", level: 80, icon: "🔧", category: "Hardware" },
  ];

  const softSkills = [
    { name: "English", level: 95, icon: "🇬🇧" },
    { name: "French", level: 90, icon: "🇫🇷" },
    { name: "Kinyarwanda", level: 100, icon: "🇷🇼" },
    { name: "Swahili", level: 75, icon: "🇹🇿" },
    { name: "Communication", level: 92, icon: "💬" },
    { name: "Leadership", level: 88, icon: "👑" },
    { name: "Team Work", level: 95, icon: "🤝" },
    { name: "Cooperation", level: 90, icon: "🤝" },
  ];

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-6 h-6" />,
      skills: ["JavaScript", "TypeScript", "Python", "C++", "Java"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Frameworks & Libraries",
      icon: <Globe className="w-6 h-6" />,
      skills: ["React.js", "Next.js", "FastAPI", "Django", "Node.js"],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "AI & Machine Learning",
      icon: <Brain className="w-6 h-6" />,
      skills: ["CNN", "Deep Learning", "Model Training", "Computer Vision", "NLP"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "System & Analysis",
      icon: <Database className="w-6 h-6" />,
      skills: ["System Analysis", "Data Analysis", "Performance Optimization", "IoT"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Embedded Systems",
      icon: <Cpu className="w-6 h-6" />,
      skills: ["Microcontrollers", "Sensor Integration", "Hardware Programming"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: "Soft Skills",
      icon: <Users className="w-6 h-6" />,
      skills: ["Leadership", "Communication", "Team Work", "Problem Solving"],
      color: "from-teal-500 to-blue-500"
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical and soft skills, developed through hands-on projects and continuous learning.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-white mb-4`}>
                {category.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {category.title}
              </h3>
              
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between">
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{skill}</span>
                    <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000`}
                        style={{ 
                          width: `${85 + Math.random() * 15}%`,
                          animationDelay: `${skillIndex * 100}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Language Skills */}
        <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Language Proficiency
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {softSkills.map((skill, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{skill.icon}</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{skill.name}</h4>
                <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full transition-all duration-1000"
                    style={{ 
                      width: `${skill.level}%`,
                      animationDelay: `${index * 100}ms`
                    }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{skill.level}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16 text-center">
          <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-200/50 dark:border-gray-700/50 inline-block">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
              🎓
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Rwanda Coding Academy
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Recently Graduated - Software Engineering & AI/ML Specialization
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
