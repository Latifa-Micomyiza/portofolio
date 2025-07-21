import React from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
      {
      title: "Paypress -Transaction Management",
      description:
        "A production-ready online store with real-time inventory, Stripe payment integration, and admin dashboard for order and analytics tracking.",
      image:
        "https://www.superiorpress.com/hubfs/Copy%20of%20Our%20Evolution%20Tracks%20a%20Century%20of%20Innovation.png?auto=compress&cs=tinysrgb&w=600",
      tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
      featured: false,
      liveDemo: "https://paypress.vercel.app/",
      sourceCode: "https://github.com/AngeleMarie/paypress",
    },
     {
      title: "Ingenzi Mobile App",
      description:
        "A beautifully crafted mobile platform that empowers Rwandan artists to showcase and sell their artwork in a modern digital gallery. Designed for seamless browsing, secure purchases, and storytelling through art.",
      image:
        "https://static.wixstatic.com/media/038e2a_aa81d262ae664fcabf28758545d3a5ae~mv2.jpg/v1/fill/w_980,h_735,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/038e2a_aa81d262ae664fcabf28758545d3a5ae~mv2.jpg?auto=compress&cs=tinysrgb&w=600",
      tags: ["React Native", "Firebase", "Expo", "TailwindCSS"],
      featured: true,
      liveDemo:
        "https://www.figma.com/design/XpWEDPNnWIun0hES6Q4T2v/Gallery?node-id=0-1&t=l2rV9t9Vy6HiYlHQ-1",
      sourceCode: "https://github.com/AngeleMarie/Galileop", // no source code link provided
    },
      {
      title: "Smart Parking with AI & IoT",
      description:
        "A real-time parking system integrating embedded devices, YOLOv8 for license plate detection, and PayPress for seamless payments. Includes automated gates and distance sensors.",
      image:
        "https://da28rauy2a860.cloudfront.net/outdoordesign.com.au/contents/5864/20180306102902_889.jpg?auto=compress&cs=tinysrgb&w=600",
      tags: ["YOLOv8", "Embedded C", "Python", "Blender"],
      featured: true,
      liveDemo: "#",
      sourceCode: "https://github.com/AngeleMarie/pms",
    },
  
    {
      title: "Spotify Listening Insights",
      description:
        "An interactive dashboard that tracks Spotify user data and visualizes listening patterns using dynamic charts. Highlights include top genres, audio features, and personalized trends.",
      image:
        "https://montrealethics.ai/wp-content/uploads/2022/05/alexander-shatov-JlO3-oY5ZlQ-unsplash-scaled.jpg?auto=compress&cs=tinysrgb&w=600",
      tags: ["React", "Node.js", "Spotify API", "Chart.js"],
      featured: true,
      liveDemo: "#", // No live demo link provided
      sourceCode: "https://github.com/AngeleMarie/spotify",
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
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  {project.sourceCode !== "#" ? (
                    <a
                      href={project.sourceCode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 border-2 border-purple-600 text-purple-600 dark:text-purple-400 rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-300"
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
