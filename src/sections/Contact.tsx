import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'mostafa.askar.dev@gmail.com',
      href: 'mailto:mostafa.askar.dev@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '01019799297',
      href: 'tel:01019799297',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Sharkia, Egypt',
      href: '#',
    },
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/MostafaAskar' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mostafasaskar/' },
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

      // Form animation
      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      // Info animation
      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/mykdvnoa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });
      
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-light via-dark to-dark" />

      {/* Large CTA text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-teko text-[15vw] font-bold text-stroke opacity-10 whitespace-nowrap pointer-events-none select-none">
        LET'S TALK
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="font-kanit text-orange text-sm tracking-wider mb-2">GET IN TOUCH</p>
          <h2 className="font-teko text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
            LET'S <span className="text-orange">WORK TOGETHER</span>
          </h2>
          <p className="font-kanit text-gray-400 mt-4 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how I can help bring your ideas to life
            with robust and scalable backend solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-dark-light border border-gray-800 rounded-xl p-6 lg:p-8"
          >
            <h3 className="font-teko text-2xl text-white mb-6">Send a Message</h3>
            
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-kanit text-gray-400 text-sm mb-2 block">Your Name</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="bg-dark-lighter border-gray-700 text-white placeholder:text-gray-600 focus:border-orange"
                  />
                </div>
                <div>
                  <label className="font-kanit text-gray-400 text-sm mb-2 block">Your Email</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="bg-dark-lighter border-gray-700 text-white placeholder:text-gray-600 focus:border-orange"
                  />
                </div>
              </div>
              
              <div>
                <label className="font-kanit text-gray-400 text-sm mb-2 block">Subject</label>
                <Input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry"
                  required
                  className="bg-dark-lighter border-gray-700 text-white placeholder:text-gray-600 focus:border-orange"
                />
              </div>
              
              <div>
                <label className="font-kanit text-gray-400 text-sm mb-2 block">Message</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className="bg-dark-lighter border-gray-700 text-white placeholder:text-gray-600 focus:border-orange resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange hover:bg-orange-dark text-white py-3 rounded-lg transition-all duration-300 hover:shadow-glow disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : submitted ? (
                  <span className="flex items-center gap-2">
                    Message Sent!
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send size={18} />
                    Send Message
                  </span>
                )}
              </Button>
            </div>
          </form>

          {/* Contact Info */}
          <div ref={infoRef} className="space-y-8">
            {/* Contact details */}
            <div className="bg-dark-light border border-gray-800 rounded-xl p-6 lg:p-8">
              <h3 className="font-teko text-2xl text-white mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    className="flex items-center gap-4 p-4 bg-dark-lighter rounded-lg hover:border-orange/30 border border-transparent transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-orange/20 rounded-lg flex items-center justify-center group-hover:bg-orange/30 transition-colors">
                      <info.icon className="text-orange" size={20} />
                    </div>
                    <div>
                      <p className="font-kanit text-gray-400 text-sm">{info.label}</p>
                      <p className="font-kanit text-white">{info.value}</p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-gray-600 ml-auto group-hover:text-orange transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className="bg-dark-light border border-gray-800 rounded-xl p-6 lg:p-8">
              <h3 className="font-teko text-2xl text-white mb-6">Follow Me</h3>
              
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-14 h-14 bg-dark-lighter border border-gray-700 rounded-lg flex items-center justify-center hover:border-orange hover:bg-orange/10 transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon
                      size={22}
                      className="text-gray-400 group-hover:text-orange transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="bg-gradient-to-r from-orange/20 to-orange/5 border border-orange/30 rounded-xl p-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <p className="font-kanit text-white">Available for freelance work</p>
              </div>
              <p className="font-kanit text-gray-400 text-sm mt-2">
                I'm currently open to new projects and opportunities. Let's build something amazing together!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-24 pt-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="font-teko text-3xl font-bold text-white">
              M.A.
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap justify-center gap-6">
              {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-kanit text-gray-400 hover:text-orange transition-colors text-sm"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="font-kanit text-gray-500 text-sm">
              © 2024 Mostafa Askar. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
