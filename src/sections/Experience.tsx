import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      company: 'Vlora Software',
      position: 'Full Stack Developer',
      period: 'Jan 2025 – Present',
      location: 'Cairo, Egypt',
      description: [
        'Developed Software Solutions both as a backend using Laravel Framework and frontend using modern technologies like Angular',
        'Held meetings with clients understanding their requirements and harness the optimal, most efficient technical solution',
        'Supervised other team members in a collaborative and positive environment to achieve company goals',
      ],
      type: 'fulltime',
    },
    {
      company: 'Time For Social',
      position: 'Back-End Developer',
      period: 'Nov 2023 – Nov 2024',
      location: 'Cairo, Egypt',
      description: [
        'Built Project For Mkryo auctions (Mkryo) - A multi-vendor e-commerce platform',
        'Built Full Back-end (APIs - Services) for many Apps for companies based in Saudi Arabia',
        'Worked with Mobile app developers to build apps including Rahwan home services app',
        'Built project for Service company with Appointments booking, creating visits and reports',
        'Worked on a real estate project, developing backend features using PHP and Laravel',
        'Built E-commerce projects with payment integrations',
      ],
      type: 'fulltime',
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

      // Timeline items animation
      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll('.timeline-item');
        
        items.forEach((item, index) => {
          gsap.fromTo(
            item,
            { x: index % 2 === 0 ? -50 : 50, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 80%',
              },
            }
          );
        });

        // Timeline line animation
        const line = timelineRef.current.querySelector('.timeline-line');
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 1.5,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: timelineRef.current,
                start: 'top 70%',
              },
            }
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="font-kanit text-orange text-sm tracking-wider mb-2">MY JOURNEY</p>
          <h2 className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
            WORK <span className="text-orange">EXPERIENCE</span>
          </h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Center line - desktop only */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-800 -translate-x-1/2">
            <div className="timeline-line absolute inset-x-0 top-0 bg-gradient-to-b from-orange via-orange to-transparent origin-top" style={{ height: '100%' }} />
          </div>

          {/* Experience items */}
          <div className="space-y-12 lg:space-y-0">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`timeline-item relative lg:grid lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 0 ? '' : 'lg:direction-rtl'
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden lg:flex absolute left-1/2 top-0 -translate-x-1/2 z-10">
                  <div className="w-4 h-4 bg-orange rounded-full shadow-glow animate-pulse-glow" />
                </div>

                {/* Content */}
                <div
                  className={`${
                    index % 2 === 0
                      ? 'lg:pr-16 lg:text-right'
                      : 'lg:col-start-2 lg:pl-16'
                  }`}
                >
                  <div className="bg-dark-light border border-gray-800 rounded-xl p-6 lg:p-8 hover:border-orange/30 transition-all duration-300 card-hover">
                    {/* Header */}
                    <div className={`flex items-start gap-4 mb-4 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 bg-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase className="text-orange" size={24} />
                      </div>
                      <div className={index % 2 === 0 ? 'lg:text-right' : ''}>
                        <h3 className="font-teko text-2xl lg:text-3xl text-white">{exp.position}</h3>
                        <p className="font-kanit text-orange">{exp.company}</p>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className={`flex flex-wrap gap-4 mb-4 text-sm ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar size={14} />
                        <span className="font-kanit">{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <MapPin size={14} />
                        <span className="font-kanit">{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className={`space-y-2 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
                      {exp.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="font-kanit text-gray-400 text-sm leading-relaxed flex items-start gap-2"
                          style={{ direction: 'ltr' }}
                        >
                          <span className="text-orange mt-1.5">•</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden lg:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
