import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, Server, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bgTitleRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const services = [
    { icon: Code2, title: 'Backend Development', desc: 'Robust server-side solutions' },
    { icon: Database, title: 'Database Design', desc: 'Optimized data structures' },
    { icon: Server, title: 'API Integration', desc: 'RESTful & secure APIs' },
    { icon: Shield, title: 'Authentication', desc: 'Secure auth systems' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background title parallax
      if (bgTitleRef.current) {
        gsap.fromTo(
          bgTitleRef.current,
          { x: -100 },
          {
            x: 100,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      // Image mask reveal
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
          {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: imageRef.current,
              start: 'top 80%',
            },
          }
        );

        // Image scale on scroll
        gsap.fromTo(
          imageRef.current.querySelector('img'),
          { scale: 1.2 },
          {
            scale: 1,
            scrollTrigger: {
              trigger: imageRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      // Content slide up
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      // Stats counter animation
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
            },
          }
        );
      }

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Large background title */}
      <div
        ref={bgTitleRef}
        className="absolute top-1/2 left-0 -translate-y-1/2 font-teko text-[20vw] font-bold text-stroke opacity-20 whitespace-nowrap pointer-events-none select-none"
      >
        ABOUT ME
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-16">
          <p className="font-kanit text-orange text-sm tracking-wider mb-2">WHO I AM</p>
          <h2 ref={titleRef} className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
            ABOUT <span className="text-orange">ME</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative">
            <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
              {/* Decorative frame */}
              <div className="absolute -inset-4 border-2 border-orange/20 rounded-lg" />
              <div className="absolute -inset-8 border border-orange/10 rounded-lg" />
              
              {/* Main image */}
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <img
                  src="/about-image.jpg"
                  alt="Mostafa Askar working"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 bg-dark-light border border-gray-700 p-4 rounded-lg shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange/20 rounded-full flex items-center justify-center">
                    <Code2 className="text-orange" size={24} />
                  </div>
                  <div>
                    <p className="font-teko text-2xl font-bold text-white">20+</p>
                    <p className="font-kanit text-gray-400 text-sm">Projects</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <h3 className="font-teko text-3xl sm:text-4xl text-white mb-6">
              Passionate About Building
              <span className="text-orange"> Scalable Solutions</span>
            </h3>

            <div className="space-y-4 mb-8">
              <p className="font-kanit text-gray-400 leading-relaxed">
                I specialize in delivering high-quality code, optimizing performance, and 
                implementing secure authentication and authorization systems. With hands-on 
                experience in PHP, Laravel, MySQL, and API development, I bring ideas to life 
                through robust backend solutions.
              </p>
              <p className="font-kanit text-gray-400 leading-relaxed">
                Passionate about problem-solving and continuous learning, I strive to create 
                efficient, secure, and scalable applications that meet modern business needs. 
                My approach combines technical expertise with a keen eye for detail.
              </p>
            </div>

            {/* Services grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group p-4 bg-dark-light border border-gray-800 rounded-lg hover:border-orange/50 transition-all duration-300"
                >
                  <service.icon className="text-orange mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <h4 className="font-teko text-lg text-white">{service.title}</h4>
                  <p className="font-kanit text-gray-500 text-sm">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: '2+', label: 'Years Experience' },
            { value: '20+', label: 'Projects Completed' },
            { value: '10+', label: 'Happy Clients' },
            { value: '15+', label: 'Technologies' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-dark-light border border-gray-800 rounded-lg hover:border-orange/30 transition-colors"
            >
              <p className="font-teko text-4xl sm:text-5xl font-bold text-orange mb-2">{stat.value}</p>
              <p className="font-kanit text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
