import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, Award, Building2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const education = [
    {
      institution: 'Information Technology Institute (ITI)',
      degree: 'Full Stack Web Development Using PHP',
      period: '2023 – 2024',
      details: [
        'Intensive Coding Camp (ICC) - Full Stack Web Development Using PHP',
        'Ministry of Communications and Information Technology (MCIT)',
        'Comprehensive training in modern web development technologies',
      ],
      icon: GraduationCap,
    },
    {
      institution: 'Zagazig University',
      degree: 'Bachelor of Computer and Information Technology',
      period: '2017 – 2021',
      details: [
        'Graduation grade: Good',
        'Graduation Project: Cars Rental System',
        'Project Grade: Excellent',
      ],
      icon: Building2,
    },
  ];

  const certifications = [
    { name: 'Linux (Red Hat S.A. I)', issuer: 'Red Hat' },
    { name: 'Full Stack Development', issuer: 'ITI' },
    { name: 'Web Development', issuer: 'MCIT' },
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

      // Cards animation
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.edu-card');
        
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      // Certifications animation
      const certs = sectionRef.current?.querySelectorAll('.cert-badge');
      if (certs) {
        gsap.fromTo(
          certs,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: certs[0],
              start: 'top 90%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-tl from-orange/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="font-kanit text-orange text-sm tracking-wider mb-2">LEARNING PATH</p>
          <h2 className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
            EDUCATION <span className="text-orange">& COURSES</span>
          </h2>
        </div>

        {/* Education cards */}
        <div ref={cardsRef} className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {education.map((edu, index) => (
            <div
              key={index}
              className="edu-card bg-dark-light border border-gray-800 rounded-xl p-6 lg:p-8 hover:border-orange/30 transition-all duration-300 card-hover"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-orange/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <edu.icon className="text-orange" size={28} />
                </div>
                <div>
                  <h3 className="font-teko text-2xl text-white">{edu.degree}</h3>
                  <p className="font-kanit text-orange">{edu.institution}</p>
                </div>
              </div>

              {/* Period */}
              <div className="flex items-center gap-2 text-gray-400 mb-4">
                <Calendar size={16} />
                <span className="font-kanit text-sm">{edu.period}</span>
              </div>

              {/* Details */}
              <ul className="space-y-2">
                {edu.details.map((detail, dIndex) => (
                  <li
                    key={dIndex}
                    className="font-kanit text-gray-400 text-sm flex items-start gap-2"
                  >
                    <Award size={14} className="text-orange mt-1 flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="text-center">
          <h3 className="font-teko text-2xl text-white mb-6">Certifications & Training</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="cert-badge px-6 py-3 bg-dark-lighter border border-gray-800 rounded-full flex items-center gap-3 hover:border-orange/50 transition-all duration-300"
              >
                <Award size={18} className="text-orange" />
                <div className="text-left">
                  <p className="font-kanit text-white text-sm">{cert.name}</p>
                  <p className="font-kanit text-gray-500 text-xs">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="mt-12 text-center">
          <h3 className="font-teko text-2xl text-white mb-6">Languages</h3>
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-dark-light border-2 border-orange rounded-full flex items-center justify-center mb-2 mx-auto">
                <span className="font-teko text-2xl text-orange">AR</span>
              </div>
              <p className="font-kanit text-white text-sm">Arabic</p>
              <p className="font-kanit text-gray-500 text-xs">Native</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-dark-light border border-gray-700 rounded-full flex items-center justify-center mb-2 mx-auto">
                <span className="font-teko text-2xl text-gray-400">EN</span>
              </div>
              <p className="font-kanit text-white text-sm">English</p>
              <p className="font-kanit text-gray-500 text-xs">Intermediate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
