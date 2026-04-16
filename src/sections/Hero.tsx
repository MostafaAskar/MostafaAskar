import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Mail, Phone, MapPin } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for entrance animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Headline animation - split characters
      if (headlineRef.current) {
        tl.fromTo(
          headlineRef.current,
          { y: 100, opacity: 0, rotateX: 90 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1 },
          0.2
        );
      }

      // Subheadline
      if (subheadlineRef.current) {
        tl.fromTo(
          subheadlineRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.4
        );
      }

      // Description
      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { filter: 'blur(10px)', opacity: 0 },
          { filter: 'blur(0px)', opacity: 1, duration: 0.8 },
          0.6
        );
      }

      // Profile image - 3D swing in
      if (imageRef.current) {
        tl.fromTo(
          imageRef.current,
          { rotateY: 90, z: -500, opacity: 0 },
          { rotateY: -15, z: 0, opacity: 1, duration: 1.2 },
          0.4
        );
      }

      // Experience badge
      if (badgeRef.current) {
        tl.fromTo(
          badgeRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
          0.8
        );
      }

      // CTA buttons
      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          0.8
        );
      }

      // Floating animation for image
      gsap.to(imageRef.current, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Badge orbit animation
      gsap.to(badgeRef.current, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none',
        transformOrigin: '-100px 100px',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Mouse move effect for image
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const xPercent = (clientX / innerWidth - 0.5) * 2;
      const yPercent = (clientY / innerHeight - 0.5) * 2;

      gsap.to(imageRef.current, {
        rotateY: -15 + xPercent * 10,
        rotateX: yPercent * -10,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-dark"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark-lighter" />
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1">
            {/* Greeting */}
            <p className="font-kanit text-orange text-lg mb-4 tracking-wider">
              HELLO!
            </p>

            {/* Main headline */}
            <h1
              ref={headlineRef}
              className="font-teko text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-none mb-4"
              style={{ perspective: '1000px' }}
            >
              I'M MOSTAFA
              <br />
              <span className="text-orange">ASKAR</span>
            </h1>

            {/* Subheadline */}
            <p
              ref={subheadlineRef}
              className="font-teko text-2xl sm:text-3xl text-gray-400 mb-6 tracking-wide"
            >
              BACK-END DEVELOPER
            </p>

            {/* Description */}
            <p
              ref={descRef}
              className="font-kanit text-gray-400 text-base sm:text-lg max-w-xl mb-8 leading-relaxed"
            >
              I am a Backend Developer with 2 years of experience in building scalable 
              and efficient web applications. I specialize in PHP, Laravel, MySQL, and 
              API development, delivering high-quality code and secure authentication systems.
            </p>

            {/* Contact info */}
            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="mailto:mostafa.askar.dev@gmail.com"
                className="flex items-center gap-2 text-gray-400 hover:text-orange transition-colors"
              >
                <Mail size={16} />
                <span className="font-kanit text-sm">mostafa.askar.dev@gmail.com</span>
              </a>
              <a
                href="tel:01019799297"
                className="flex items-center gap-2 text-gray-400 hover:text-orange transition-colors"
              >
                <Phone size={16} />
                <span className="font-kanit text-sm">01019799297</span>
              </a>
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={16} />
                <span className="font-kanit text-sm">Sharkia, Egypt</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('#contact')}
                className="font-kanit bg-orange hover:bg-orange-dark text-white px-8 py-3 rounded-full transition-all duration-300 hover:shadow-glow-lg flex items-center gap-2"
              >
                LET'S TALK
                <ArrowDown size={18} />
              </button>
              <button
                onClick={() => scrollToSection('#projects')}
                className="font-kanit border border-gray-600 hover:border-orange text-white px-8 py-3 rounded-full transition-all duration-300 hover:bg-white/5"
              >
                VIEW PROJECTS
              </button>
            </div>
          </div>

          {/* Right content - Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
            <div
              ref={imageRef}
              className="relative"
              style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
            >
              {/* Main image container */}
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px]">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-orange/20 rounded-full blur-3xl scale-110" />
                
                {/* Image */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-orange/30 transition-all duration-500">
                  <img
                    src="/hero-profile.jpg"
                    alt="Mostafa Askar"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Experience badge */}
                <div
                  ref={badgeRef}
                  className="absolute -bottom-4 -left-4 bg-orange text-white px-6 py-3 rounded-full shadow-glow-lg"
                >
                  <span className="font-teko text-3xl font-bold">2+</span>
                  <span className="font-kanit text-sm ml-2">Years Exp.</span>
                </div>

                {/* Floating tech icons */}
                <div className="absolute -top-4 -right-4 w-14 h-14 bg-dark-light rounded-full flex items-center justify-center border border-gray-700 animate-float">
                  <span className="font-teko text-orange text-xl">PHP</span>
                </div>
                <div className="absolute top-1/4 -right-8 w-12 h-12 bg-dark-light rounded-full flex items-center justify-center border border-gray-700 animate-float" style={{ animationDelay: '0.5s' }}>
                  <span className="font-teko text-orange text-lg">LV</span>
                </div>
                <div className="absolute bottom-1/4 -right-6 w-10 h-10 bg-dark-light rounded-full flex items-center justify-center border border-gray-700 animate-float" style={{ animationDelay: '1s' }}>
                  <span className="font-teko text-orange text-sm">SQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-kanit text-gray-500 text-sm">Scroll Down</span>
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-orange rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
