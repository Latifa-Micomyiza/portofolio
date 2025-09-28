import React from 'react';
import { Github, Star } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "AgriNExa - Smart Agriculture Platform",
      description:
        "An innovative agri-tech project that combines IoT sensors with seamless mobile experience, allowing farmers to obtain real-time soil data and make data-driven, precise decisions for optimal crop yield and sustainable farming practices.",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=compress&cs=tinysrgb&w=600",
      tags: ["IoT", "React.js", "Node.js", "Machine Learning", "Mobile App"],
      featured: true,
      sourceCode: "#",
    },
    {
      title: "Rofand - AI-Powered Document Recovery",
      description:
        "An all-in-one intelligent system that helps users find and relocate their lost documents. Powered by advanced AI algorithms and intensive search capabilities, it provides a seamless document management and recovery experience.",
      image:
        "https://images.unsplash.com/photo-1488229297570-58520851e868?auto=compress&cs=tinysrgb&w=600",
      tags: ["AI", "FastAPI", "Django", "Computer Vision", "Search Algorithms"],
      featured: true,
      sourceCode: "#",
    },
    {
      title: "Digital Heritage Platform - System Analysis",
      description:
        "Comprehensive system analysis and optimization for a digital heritage platform. As a digital analyst, I analyzed system performance, identified bottlenecks, implemented machine learning models for data processing, and enhanced user experience through data-driven insights and recommendations.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=compress&cs=tinysrgb&w=600",
      tags: ["System Analysis", "Machine Learning", "Data Analysis", "Performance Optimization"],
      featured: false,
      sourceCode: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-20">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-12 group`}
            >
              {/* Text Content */}
              <div className="flex-1 space-y-6">
                {project.featured && (
                  <div className="flex items-center gap-2 text-yellow-500 mb-2">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-xs font-medium">FEATURED PROJECT</span>
                  </div>
                )}

                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  {project.sourceCode !== "#" ? (
                    <a
                      href={project.sourceCode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Image */}
              <div className="flex-1">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <div className="relative bg-white/10 dark:bg-gray-800/10 backdrop-blur-lg rounded-2xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50 group-hover:shadow-2xl group-hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="w-full h-64 sm:h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
