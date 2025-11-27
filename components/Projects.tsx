import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, Zap, ArrowRight, X, Layers, Code, CheckCircle } from 'lucide-react';
import Reveal from './Reveal';
import { Project } from '../types';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleDemoLink = (e: React.MouseEvent<HTMLAnchorElement>, url: string | undefined) => {
    e.stopPropagation(); // Prevent opening modal
    if (!url || url === '#') {
      e.preventDefault();
    }
  };

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="projects" className="py-24 bg-white dark:bg-dark-surface relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-300 text-xs font-medium mb-4">
                 <Zap size={14} /> Featured Work
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Selected Projects</h2>
              <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">
                A showcase of my recent work in web development and AI integration. Click on a project to see full details.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1}>
              <div 
                onClick={() => openModal(project)}
                className="group glass-card rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300 bg-slate-50 dark:bg-slate-800/40 h-full flex flex-col cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden flex-shrink-0">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                     <div>
                        <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">{project.title}</h3>
                     </div>
                     <div className="flex gap-2">
                        <a 
                          href={project.github} 
                          target={project.github !== '#' ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          onClick={(e) => handleDemoLink(e, project.github)}
                          className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <Github size={18} />
                        </a>
                        {project.link !== '#' && (
                          <a 
                            href={project.link} 
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => handleDemoLink(e, project.link)}
                            className="p-2 bg-blue-600 hover:bg-blue-500 rounded-full text-white shadow-lg shadow-blue-600/30 transition-colors"
                            aria-label={`Visit ${project.title}`}
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                     </div>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-slate-600 dark:text-gray-400 mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300 border border-blue-500/20">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-gray-400 border border-slate-200 dark:border-slate-700">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/5 text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        
        <Reveal delay={0.2}>
          <div className="mt-16 text-center">
              <a 
                href="https://github.com/omshende75" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-2 text-slate-700 dark:text-white border-b border-slate-300 dark:border-white/20 pb-1 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all"
              >
                  View GitHub Profile <ArrowRight size={16} />
              </a>
          </div>
        </Reveal>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={closeModal}
          ></div>
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl animate-fade-in flex flex-col md:flex-row">
            
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full z-10 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Modal Image */}
            <div className="md:w-2/5 h-64 md:h-auto relative">
               <img 
                 src={selectedProject.imageUrl} 
                 alt={selectedProject.title} 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-slate-900/10"></div>
               <div className="absolute bottom-6 left-6 md:hidden">
                  <h3 className="text-2xl font-bold text-white shadow-black drop-shadow-md">{selectedProject.title}</h3>
               </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 p-6 md:p-10 text-left">
               <div className="hidden md:block mb-2">
                 <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{selectedProject.title}</h2>
               </div>

               <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                      {tag}
                    </span>
                  ))}
               </div>

               <div className="prose prose-slate dark:prose-invert max-w-none">
                 <p className="text-lg leading-relaxed mb-6">
                   {selectedProject.longDescription || selectedProject.description}
                 </p>

                 {selectedProject.features && (
                   <div className="mb-6">
                     <h4 className="flex items-center gap-2 text-lg font-semibold mb-3 text-slate-800 dark:text-slate-200">
                       <Layers size={18} className="text-purple-500" /> Key Features
                     </h4>
                     <ul className="space-y-2">
                       {selectedProject.features.map((feature, idx) => (
                         <li key={idx} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                           <CheckCircle size={16} className="mt-1 text-green-500 flex-shrink-0" />
                           <span>{feature}</span>
                         </li>
                       ))}
                     </ul>
                   </div>
                 )}

                 <div className="mt-8 flex gap-4">
                    <a 
                      href={selectedProject.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
                    >
                      <Github size={18} /> View Code
                    </a>
                    {selectedProject.link !== '#' && (
                      <a 
                        href={selectedProject.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-white font-medium transition-colors"
                      >
                        <ExternalLink size={18} /> Live Demo
                      </a>
                    )}
                 </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;