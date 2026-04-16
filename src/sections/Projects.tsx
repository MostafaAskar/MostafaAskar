import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  const projects = [
    {
      name: 'kdtc.sa',
      title: 'Learning Management System',
      description: 'An online platform for managing educational courses with student activities tracking and payment integration.',
      image: '/project-kdtc.jpg',
      technologies: ['Laravel', 'PHP', 'MySQL', 'Payment APIs'],
      features: ['Student Activities Module', 'Tamara & Moyasar Payments', 'Course Management'],
    },
    {
      name: 'Mkryo',
      title: 'Auction E-Commerce Platform',
      description: 'A multi-vendor e-commerce platform with product listings, bidding system, and transactions.',
      image: '/project-mkryo.jpg',
      technologies: ['Laravel', 'PHP', 'MySQL', 'Real-time Bidding'],
      features: ['Multi-vendor System', 'Live Auctions', 'Payment Integration'],
    },
    {
      name: 'Wessam Real Estate',
      title: 'Real Estate Platform',
      description: 'A comprehensive real estate platform with property listing and management features.',
      image: '/project-wessam.jpg',
      technologies: ['Laravel', 'PHP', 'MySQL', 'Vue.js'],
      features: ['Property Listings', 'Search & Filters', 'Admin Dashboard'],
    },
    {
      name: 'Rahwan App',
      title: 'Home Services Platform',
      description: 'On-demand home services app with user app and admin dashboard with PayMob payment integration.',
      image: '/project-rahwan.jpg',
      technologies: ['Laravel', 'PHP', 'MySQL', 'PayMob'],
      features: ['Service Booking', 'PayMob Payments', 'Visit Reports'],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 85%',
            },
          }
        );
      }

      // Project cards animation
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.project-card');
        
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-1/2 h-1/2 bg-gradient-to-r from-orange/5 to-transparent -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="font-kanit text-orange text-sm tracking-wider mb-2">PORTFOLIO</p>
          <h2 className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
            MY <span className="text-orange">PROJECTS</span>
          </h2>
          <p className="font-kanit text-gray-400 mt-4 max-w-2xl mx-auto">
            A selection of projects I've worked on, showcasing my expertise in backend development,
            API integration, and full-stack solutions.
          </p>
        </div>

        {/* Projects grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group relative bg-dark-light border border-gray-800 rounded-xl overflow-hidden hover:border-orange/30 transition-all duration-500"
              onMouseEnter={() => setActiveProject(index)}
              onMouseLeave={() => setActiveProject(null)}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="project-overlay absolute inset-0 bg-dark/90 opacity-0 transition-opacity duration-500 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="flex justify-center gap-4 mb-4">
                      <button className="w-12 h-12 bg-orange rounded-full flex items-center justify-center hover:bg-orange-dark transition-colors">
                        <ExternalLink size={20} className="text-white" />
                      </button>
                      <button className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors">
                        <Github size={20} className="text-white" />
                      </button>
                    </div>
                    <p className="font-kanit text-gray-400 text-sm">View Project</p>
                  </div>
                </div>

                {/* Project badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-orange/90 rounded-full">
                  <span className="font-kanit text-white text-xs">{project.name}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-teko text-2xl text-white mb-2 group-hover:text-orange transition-colors">
                  {project.title}
                </h3>
                <p className="font-kanit text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.features.map((feature, fIndex) => (
                    <span
                      key={fIndex}
                      className="px-2 py-1 bg-dark-lighter border border-gray-700 rounded text-xs font-kanit text-gray-400"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Code2 size={14} className="text-orange" />
                  {project.technologies.map((tech, tIndex) => (
                    <span
                      key={tIndex}
                      className="font-kanit text-gray-500 text-xs"
                    >
                      {tech}{tIndex < project.technologies.length - 1 ? ',' : ''}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover border effect */}
              <div
                className={`absolute inset-0 border-2 border-orange rounded-xl transition-opacity duration-300 pointer-events-none ${
                  activeProject === index ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          ))}
        </div>

        {/* More projects indicator */}
        <div className="text-center mt-12">
          <p className="font-kanit text-gray-400 text-sm mb-4">
            And many more projects including: okaz.edu.sa, dakanarab, NatureOrigins Cafe, 
            AlQaswaa, zahraa.shop, and rolan-construction
          </p>
          <a
            href="https://github.com/MostafaAskar"
            target="_blank"
            rel="noopener noreferrer"
            className="font-kanit text-orange hover:text-white transition-colors flex items-center gap-2 mx-auto"
          >
            <Github size={18} />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
