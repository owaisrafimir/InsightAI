import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Twitter, Mail, ExternalLink, Menu, X, ChevronDown, Code, Brain, Database, Zap } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
      return;
    }

    setFormStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus(''), 5000);
  };

  const navItems = ['home', 'about', 'projects', 'skills', 'testimonials', 'contact'];
  
  const projects = [
  {
    title: 'InsightAI',
    description:
      'Data-to-Insight Analyzer that turns CSV/Excel into insights with smart visualizations and recommendations – runs 100% in the browser.',
    color: 'from-purple-600 to-pink-600',
    icon: <Brain size={80} className="text-white/90 z-10" />,
    textColor: 'text-purple-400',
    tech: ['React', 'Vite', 'TypeScript', 'Recharts'],
    bgColor: 'bg-purple-500/20',
    borderColor: 'border-purple-500/30',
    liveUrl: 'https://insight-ai-demo.netlify.app/',   // put your real URL here
    codeUrl: 'https://github.com/YOUR_USERNAME/insightai' // optional, if you have repo
  },

    {
      title: 'TaskFlow Pro',
      description: 'AI-powered project management platform with intelligent task prioritization, team collaboration features, and real-time analytics dashboard.',
      color: 'from-blue-600 to-cyan-600',
      icon: <Zap size={80} className="text-white/90 z-10" />,
      textColor: 'text-blue-400',
      tech: ['Next.js', 'Node.js', 'MongoDB', 'Socket.io'],
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/30'
    },
    {
      title: 'CodeMentor AI',
      description: 'Interactive coding assistant that provides real-time code review, suggestions, and learning resources. Built with Claude API for intelligent feedback.',
      color: 'from-green-600 to-emerald-600',
      icon: <Code size={80} className="text-white/90 z-10" />,
      textColor: 'text-green-400',
      tech: ['React', 'TypeScript', 'Claude API', 'Firebase'],
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/30'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CTO, TechStart Inc.',
      text: 'Owais delivered an outstanding AI-powered analytics platform that transformed how we handle data. The integration was seamless and the results exceeded expectations.',
      avatar: '👩‍💼'
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager, DataFlow',
      text: 'Working with Owais was a pleasure. Their expertise in AI and full-stack development brought our vision to life. Highly recommended for complex projects.',
      avatar: '👨‍💻'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, InnovateLabs',
      text: 'The InsightAI platform Owais built for us has become indispensable. The intelligent analysis and intuitive interface have saved us countless hours.',
      avatar: '👩‍🔬'
    }
  ];

  const skills = {
    languages: [
      { name: 'React & Next.js', level: 95 },
      { name: 'Python', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Node.js', level: 85 }
    ],
    tools: [
      { name: 'Claude API', level: 92 },
      { name: 'TensorFlow & PyTorch', level: 85 },
      { name: 'Docker & Kubernetes', level: 80 },
      { name: 'AWS & Cloud Services', level: 82 }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              DevPortfolio
            </div>

            <div className="hidden md:flex space-x-8">
              {navItems.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors duration-300 hover:text-purple-400 ${
                    activeSection === section ? 'text-purple-400' : 'text-gray-300'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-purple-500/20">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize py-2 hover:text-purple-400 transition-colors"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="mb-6 inline-block">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-purple-400 to-pink-500 p-1 shadow-2xl shadow-purple-500/50">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                  <Code size={48} className="text-purple-400" />
                </div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Owais Ahmad Mir
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              AI & Full-Stack Developer
            </p>
            
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              Building intelligent applications that transform data into insights. 
              Specialized in AI integration, modern web technologies, and creating seamless user experiences.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 transform hover:scale-105 transition-all duration-300"
              >
                View My Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-slate-800 border-2 border-purple-500 rounded-lg font-semibold text-white hover:bg-slate-700 transform hover:scale-105 transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown size={32} className="mx-auto text-purple-400" />
          </div>
        </div>
      </section>

      <section id="about" className="min-h-screen flex items-center py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate full-stack developer with a focus on artificial intelligence and machine learning integration. 
                With over 5 years of experience, I specialize in building scalable web applications that leverage cutting-edge AI technologies.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                My journey started with a fascination for how technology can solve real-world problems. 
                Today, I work at the intersection of AI and web development, creating intelligent solutions that make a difference.
              </p>

              <div className="flex flex-wrap gap-3 pt-4">
                {['React', 'Node.js', 'Python', 'Claude API', 'TensorFlow', 'PostgreSQL', 'AWS', 'Docker'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium hover:bg-purple-500/30 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-6 rounded-xl border border-purple-500/30 hover:scale-105 transition-transform">
                <Brain size={40} className="text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">AI Integration</h3>
                <p className="text-gray-400">Claude, GPT, TensorFlow</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-6 rounded-xl border border-purple-500/30 hover:scale-105 transition-transform">
                <Code size={40} className="text-pink-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Full-Stack</h3>
                <p className="text-gray-400">React, Node.js, Python</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-6 rounded-xl border border-purple-500/30 hover:scale-105 transition-transform">
                <Database size={40} className="text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Data Science</h3>
                <p className="text-gray-400">Analytics, ML Models</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-6 rounded-xl border border-purple-500/30 hover:scale-105 transition-transform">
                <Zap size={40} className="text-pink-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Performance</h3>
                <p className="text-gray-400">Optimization, Scaling</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="min-h-screen py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-center text-gray-400 mb-12 text-lg">
            Here are some of my recent works that showcase my skills and expertise
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group bg-slate-800/50 rounded-xl overflow-hidden border border-purple-500/30 hover:border-purple-500 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-2">
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  {project.icon}
                </div>
                
                <div className="p-6">
                  <h3 className={`text-2xl font-bold mb-3 ${project.textColor}`}>{project.title}</h3>
                  <p className="text-gray-300 mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span key={tech} className={`text-xs px-3 py-1 ${project.bgColor} border ${project.borderColor} rounded-full text-${project.textColor.split('-')[1]}-300`}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
  <button
    onClick={() => project.liveUrl && window.open(project.liveUrl, '_blank')}
    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    disabled={!project.liveUrl}
  >
    <ExternalLink size={16} />
    {project.liveUrl ? 'Live Demo' : 'Live Soon'}
  </button>

  <button
    onClick={() => project.codeUrl && window.open(project.codeUrl, '_blank')}
    className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    disabled={!project.codeUrl}
  >
    <Github size={16} />
    {project.codeUrl ? 'Code' : 'Code Private'}
  </button>
</div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="min-h-screen py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-purple-400 mb-4">Languages & Frameworks</h3>
              
              {skills.languages.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-medium">{skill.name}</span>
                    <span className="text-purple-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-pink-400 mb-4">AI & Tools</h3>
              
              {skills.tools.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-medium">{skill.name}</span>
                    <span className="text-pink-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-purple-500 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            What People Say
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-slate-800/50 p-6 rounded-xl border border-purple-500/30 hover:border-purple-500 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <div className="text-4xl mb-4">{testimonial.avatar}</div>
                <p className="text-gray-300 mb-4 italic">{testimonial.text}</p>
                <div className="border-t border-purple-500/30 pt-4">
                  <p className="font-bold text-purple-400">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="min-h-screen py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-center text-gray-400 mb-12 text-lg">
            Have a project in mind? Let's work together to create something amazing.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-800 border border-purple-500/30 rounded-lg focus:border-purple-500 focus:outline-none text-white transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-800 border border-purple-500/30 rounded-lg focus:border-purple-500 focus:outline-none text-white transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-800 border border-purple-500/30 rounded-lg focus:border-purple-500 focus:outline-none text-white transition-colors resize-none"
                    placeholder="Tell me about your project..."
                    style={{ minHeight: '120px' }}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-white shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 transform hover:scale-105 transition-all duration-300"
                >
                  Send Message
                </button>

                {formStatus === 'success' && (
                  <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400">
                    Message sent successfully! I'll get back to you soon.
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400">
                    Please fill in all fields with valid information.
                  </div>
                )}
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-purple-400">Connect With Me</h3>
                <div className="space-y-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-purple-500/30 hover:border-purple-500 hover:bg-slate-800 transition-all group"
                  >
                    <Github size={24} className="text-purple-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-semibold">GitHub</p>
                      <p className="text-sm text-gray-400">@owaisrafimir</p>
                    </div>
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-purple-500/30 hover:border-purple-500 hover:bg-slate-800 transition-all group"
                  >
                    <Linkedin size={24} className="text-purple-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-semibold">LinkedIn</p>
                      <p className="text-sm text-gray-400">Owais Ahmad Mir</p>
                    </div>
                  </a>

                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-purple-500/30 hover:border-purple-500 hover:bg-slate-800 transition-all group"
                  >
                    <Twitter size={24} className="text-purple-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-semibold">Twitter</p>
                      <p className="text-sm text-gray-400">@owaisrafimir</p>
                    </div>
                  </a>

                  <a
                    href="mailto:alex@example.com"
                    className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-purple-500/30 hover:border-purple-500 hover:bg-slate-800 transition-all group"
                  >
                    <Mail size={24} className="text-purple-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-sm text-gray-400">owaisrafimir@gmail.com</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-purple-500/20 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400">
              © 2025 Owais Ahmad Mir. All rights reserved.
            </div>
            <div className="flex gap-6">
              <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-purple-400 transition-colors">Home</button>
              <button onClick={() => scrollToSection('projects')} className="text-gray-400 hover:text-purple-400 transition-colors">Projects</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-purple-400 transition-colors">Contact</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}