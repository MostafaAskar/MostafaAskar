import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      name: 'Backend',
      skills: [
        { name: 'PHP', level: 95 },
        { name: 'Laravel', level: 90 },
        { name: 'MySQL', level: 85 },
        { name: 'REST APIs', level: 90 },
      ],
    },
    {
      name: 'Frontend',
      skills: [
        { name: 'JavaScript', level: 85 },
        { name: 'TypeScript', level: 75 },
        { name: 'Angular', level: 70 },
        { name: 'HTML/CSS', level: 90 },
      ],
    },
    {
      name: 'Tools & Others',
      skills: [
        { name: 'Git/GitHub', level: 85 },
        { name: 'Postman', level: 90 },
        { name: 'Apache', level: 75 },
        { name: 'Linux', level: 70 },
      ],
    },
  ];

  const allSkills = skillCategories.flatMap((cat) => cat.skills);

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

      // Skill bubbles animation
      if (cloudRef.current) {
        const bubbles = cloudRef.current.querySelectorAll('.skill-bubble');
        
        gsap.fromTo(
          bubbles,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            stagger: {
              each: 0.05,
              from: 'random',
            },
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: cloudRef.current,
              start: 'top 80%',
            },
          }
        );

        // Floating animation for each bubble
        bubbles.forEach((bubble, index) => {
          gsap.to(bubble, {
            y: Math.sin(index) * 10,
            duration: 2 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: Math.random() * 2,
          });
        });
      }

      // Category cards animation
      const cards = sectionRef.current?.querySelectorAll('.skill-category');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 85%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse repulsion effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cloudRef.current) return;

      const bubbles = cloudRef.current.querySelectorAll('.skill-bubble');
      const { clientX, clientY } = e;

      bubbles.forEach((bubble) => {
        const rect = bubble.getBoundingClientRect();
        const bubbleX = rect.left + rect.width / 2;
        const bubbleY = rect.top + rect.height / 2;

        const distX = clientX - bubbleX;
        const distY = clientY - bubbleY;
        const distance = Math.sqrt(distX * distX + distY * distY);

        if (distance < 150) {
          const force = (150 - distance) / 150;
          const moveX = -distX * force * 0.3;
          const moveY = -distY * force * 0.3;

          gsap.to(bubble, {
            x: moveX,
            y: moveY,
            duration: 0.3,
            ease: 'power2.out',
          });
        } else {
          gsap.to(bubble, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
          });
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-light to-dark" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="font-kanit text-orange text-sm tracking-wider mb-2">MY EXPERTISE</p>
          <h2 className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
            SKILLS <span className="text-orange">& TOOLS</span>
          </h2>
        </div>

        {/* Skills cloud - visual representation */}
        <div
          ref={cloudRef}
          className="relative h-64 mb-16 flex items-center justify-center"
        >
          <div className="relative">
            {/* Center text */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10">
              <p className="font-teko text-2xl text-orange">CORE</p>
              <p className="font-kanit text-gray-400 text-sm">COMPETENCIES</p>
            </div>

            {/* Orbiting skills */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {allSkills.map((skill, index) => {
                const angle = (index / allSkills.length) * 2 * Math.PI;
                const radius = 120;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <div
                    key={skill.name}
                    className="skill-bubble absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div
                      className={`px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                        hoveredSkill === skill.name
                          ? 'bg-orange border-orange text-white shadow-glow-lg scale-110'
                          : 'bg-dark-light border-gray-700 text-gray-300 hover:border-orange/50'
                      }`}
                    >
                      <span className="font-kanit text-sm whitespace-nowrap">{skill.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Skills by category */}
        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <div
              key={catIndex}
              className="skill-category bg-dark-light border border-gray-800 rounded-xl p-6 hover:border-orange/30 transition-all duration-300"
            >
              <h3 className="font-teko text-2xl text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-orange rounded-full" />
                {category.name}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-1">
                      <span className="font-kanit text-gray-300 text-sm">{skill.name}</span>
                      <span className="font-kanit text-orange text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-orange to-orange-light rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional skills tags */}
        <div className="mt-12 text-center">
          <p className="font-kanit text-gray-400 text-sm mb-4">Also experienced with:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'OOP', 'MVC', 'Data Structures', 'jQuery', 'Bootstrap', 
              'Ajax', 'JSON', 'Vue.js', 'Shopify', 'Payment Gateways'
            ].map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-dark-lighter border border-gray-800 rounded-full font-kanit text-gray-400 text-sm hover:border-orange/50 hover:text-orange transition-all duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
