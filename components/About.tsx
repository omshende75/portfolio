import React, { useState } from 'react';
import { SKILLS, PORTFOLIO_BIO, PORTFOLIO_ROLE, PORTFOLIO_OWNER } from '../constants';
import { User, Download, CheckCircle, Loader2, BookOpen, Briefcase, GraduationCap, Award, Brain, Layout, PenTool, Database } from 'lucide-react';
import Reveal from './Reveal';

const About: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const handleDownloadResume = () => {
    setIsDownloading(true);
    
    // Simulate generating/fetching the resume
    setTimeout(() => {
      const resumeContent = `
${PORTFOLIO_OWNER}
${PORTFOLIO_ROLE}

CONTACT
Phone: +91-7507528804
Email: omshende5005@gmail.com
LinkedIn: www.linkedin.com/in/om-shende-884a7531a
GitHub: github.com/omshende75

SUMMARY
${PORTFOLIO_BIO}

EDUCATION
Bachelor of Science in Computer Science | 2022-2025
MIT WPU University, Pune City
Passing: First class

SKILLS
${SKILLS.map(skill => `- ${skill.name} (${skill.category})`).join('\n')}

PROJECTS
1. House Price Prediction Using Machine Learning
   - Built a model using Python (Scikit-learn, LightGBM).
   - Performed data cleaning, encoding, feature scaling (Pandas, NumPy).
   - Visualized insights (Matplotlib, Seaborn).

2. Digit Recognition Using Deep Learning (Keras)
   - Developed a CNN model using Python and Keras.
   - Implemented data preprocessing, training, and evaluation.
   - Utilized TensorFlow, NumPy, and Matplotlib.

COURSE
AI & Data Science Course - Code Spyder Technology, Pune (6 Months)
      `.trim();

      const blob = new Blob([resumeContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Om_Shende_Resume.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setIsDownloading(false);
      setDownloadComplete(true);
      setTimeout(() => setDownloadComplete(false), 3000);
    }, 1500);
  };

  // Group skills by category
  const skillCategories = {
    'AI/ML': SKILLS.filter(s => s.category === 'AI/ML'),
    'Data Science': SKILLS.filter(s => s.category === 'Data Science'),
    'Tools & Platforms': SKILLS.filter(s => s.category === 'Tools & Platforms'),
    'Programming': SKILLS.filter(s => s.category === 'Programming'),
  };

  const getCategoryIcon = (cat: string) => {
    switch(cat) {
      case 'AI/ML': return <Brain size={18} />;
      case 'Data Science': return <Database size={18} />;
      case 'Programming': return <Layout size={18} />;
      case 'Tools & Platforms': return <PenTool size={18} />;
      default: return <BookOpen size={18} />;
    }
  };

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-dark-bg relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <Reveal width="100%">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300 text-xs font-medium mb-4">
              <User size={14} /> Profile
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              About <span className="text-blue-500">Me</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Detailed Biography & Education Timeline */}
          <div className="lg:col-span-7 space-y-12">
            <Reveal delay={0.1}>
              <div className="glass-card p-8 rounded-2xl border border-slate-200 dark:border-white/5">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Professional Biography</h3>
                <div className="prose prose-lg prose-slate dark:prose-invert text-slate-600 dark:text-gray-400">
                  <p>
                    {PORTFOLIO_BIO}
                  </p>
                  <p>
                    Currently pursuing my <strong>B.Sc. in Computer Science</strong> at <strong>MIT WPU University</strong>, I have dedicated my academic and personal time to mastering the intricacies of Artificial Intelligence. My journey began with a curiosity about how machines learn, which led me to complete an intensive 6-month Data Science & AI certification at Code Spyder Technology.
                  </p>
                  <p>
                    I excel in translating raw data into meaningful stories. Whether it's building <strong>Convolutional Neural Networks</strong> for image recognition or deploying <strong>Predictive Models</strong> for real estate, my focus is always on accuracy, efficiency, and real-world applicability.
                  </p>
                </div>
                
                <div className="mt-8">
                  <button 
                    onClick={handleDownloadResume}
                    disabled={isDownloading || downloadComplete}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                      downloadComplete 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' 
                        : 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-blue-600 dark:hover:bg-blue-100'
                    } disabled:opacity-70 disabled:cursor-not-allowed shadow-md`}
                  >
                    {isDownloading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> Generating Resume...
                      </>
                    ) : downloadComplete ? (
                      <>
                        <CheckCircle size={18} /> Resume Saved
                      </>
                    ) : (
                      <>
                        <Download size={18} /> Download Full Resume
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Timeline */}
            <Reveal delay={0.2}>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                 <GraduationCap className="text-blue-500" /> Education & Certifications
               </h3>
               <div className="space-y-6 border-l-2 border-slate-200 dark:border-slate-700 ml-3 pl-8 relative">
                  <div className="relative">
                    <span className="absolute -left-[41px] top-1 h-6 w-6 rounded-full bg-blue-500 ring-4 ring-white dark:ring-slate-900 flex items-center justify-center">
                      <BookOpen size={12} className="text-white" />
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">B.Sc. Computer Science</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">MIT WPU University, Pune | 2022 - 2025</p>
                    <p className="mt-2 text-slate-600 dark:text-gray-400">Achieved First Class distinction. Focused on Algorithms, Data Structures, and Software Engineering principles.</p>
                  </div>
                  
                  <div className="relative">
                    <span className="absolute -left-[41px] top-1 h-6 w-6 rounded-full bg-purple-500 ring-4 ring-white dark:ring-slate-900 flex items-center justify-center">
                      <Award size={12} className="text-white" />
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">AI & Data Science Certification</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Code Spyder Technology | 6 Months</p>
                    <p className="mt-2 text-slate-600 dark:text-gray-400">Intensive bootcamp covering Python, ML Algorithms (Regression, Classification, Clustering), Deep Learning (CNN, RNN), and Data Viz.</p>
                  </div>
               </div>
            </Reveal>
          </div>

          {/* Professional Skills Grid */}
          <div className="lg:col-span-5" id="skills">
            <Reveal delay={0.3}>
              <div className="bg-white dark:bg-slate-800/50 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-white/5 sticky top-24">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <Briefcase size={24} className="text-blue-500"/> Technical Arsenal
                </h3>
                
                <div className="space-y-8">
                  {Object.entries(skillCategories).map(([category, skills]) => (
                    <div key={category}>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
                        {getCategoryIcon(category)} {category}
                      </h4>
                      <div className="space-y-3">
                        {skills.map(skill => (
                          <div key={skill.name} className="group">
                             <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-700 dark:text-gray-200 font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{skill.name}</span>
                                <span className="text-slate-400 dark:text-slate-500 text-xs">{skill.level}%</span>
                             </div>
                             <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out group-hover:shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                  style={{ width: `${skill.level}%` }}
                                ></div>
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;