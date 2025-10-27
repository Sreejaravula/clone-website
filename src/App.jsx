import React, { useState, useEffect, useRef } from 'react';

// --- SVG Icons ---
// Using inline SVGs is best practice in Vite/React to avoid managing static files.

// Menu Icon
const MenuIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

// Close Icon
const CloseIcon = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// Chevron Right Icon
const ChevronRightIcon = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

// --- Header Component ---
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ["Services", "About", "Technologies", "Contact"];

  return (
    <header className="relative z-50 w-full text-white bg-gray-900 bg-opacity-80 backdrop-blur-lg border-b border-cyan-500/30">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-cyan-400">
              M2M Soft
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-medium text-gray-300 hover:text-cyan-400 transition-colors duration-300"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2 text-sm font-medium text-gray-900 bg-cyan-400 rounded-md hover:bg-cyan-300 transition-colors duration-300 shadow-lg shadow-cyan-500/20"
            >
              Get in Touch
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-cyan-400"
              aria-label="Toggle menu"
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-gray-900 bg-opacity-95 md:hidden shadow-xl animate-fade-in-down">
          <nav className="flex flex-col p-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-lg font-medium text-gray-300 rounded-md hover:bg-gray-800 hover:text-cyan-400 transition-colors duration-300"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="px-5 py-3 mt-2 text-lg text-center font-medium text-gray-900 bg-cyan-400 rounded-md hover:bg-cyan-300 transition-colors duration-300 shadow-lg shadow-cyan-500/20"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

// --- Scrolling Logos Component ---
const ScrollingLogos = () => {
  const logos = [
    "React", "Node.js", "Python", "JavaScript", "AWS", "Google Cloud",
    "TailwindCSS", "MongoDB", "PostgreSQL", "Next.js", "Vite"
  ];
  // We duplicate the logos array to create the seamless infinite scroll effect
  const extendedLogos = [...logos, ...logos];

  return (
    <div className="w-full overflow-hidden mask-gradient">
      <div className="flex w-max animate-scroll">
        {extendedLogos.map((text, index) => (
          <div key={index} className="flex-shrink-0 px-8 py-4">
            <span className="text-2xl font-semibold text-gray-400 whitespace-nowrap">
              {text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Hero Section Component ---
const HeroSection = () => {
  return (
    <section className="relative flex flex-col items-center justify-center w-full min-h-screen pt-20 text-white bg-gray-900 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-cyan-900/50 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gray-800/50 rounded-full filter blur-3xl opacity-30"></div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10 animate-fade-in-down">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-6">
          <span className="block">Build The Future</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">With Code</span>
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-gray-300 mb-10">
          We transform your complex ideas into scalable, secure, and user-friendly software solutions that drive real-world results.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#services"
            className="flex items-center justify-center gap-2 px-8 py-3 text-lg font-semibold text-gray-900 bg-cyan-400 rounded-md hover:bg-cyan-300 transition-all duration-300 shadow-lg shadow-cyan-500/30 transform hover:scale-105"
          >
            Explore Services
            <ChevronRightIcon />
          </a>
          <a
            href="#contact"
            className="px-8 py-3 text-lg font-semibold text-cyan-400 bg-gray-800 rounded-md hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </div>
      
      {/* Scrolling Logos at the bottom of the hero section */}
      <div className="absolute bottom-0 w-full py-10">
        <ScrollingLogos />
      </div>
    </section>
  );
};

// --- Service Card Component ---
const ServiceCard = ({ title, description, icon }) => (
  <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 transition-all duration-300 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-900/30 transform hover:-translate-y-2">
    <div className="mb-4">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

// --- Services Section Component ---
const ServicesSection = ({ sectionRef }) => (
  <section id="services" ref={sectionRef} className="py-24 bg-gray-900 text-white">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
          Our Services
        </h2>
        <p className="max-w-xl mx-auto text-lg text-gray-400 mt-4">
          From concept to deployment, we provide end-to-end solutions.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceCard
          title="Web Application Development"
          description="Building responsive, high-performance web applications using modern frameworks like React, Next.js, and Node.js."
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>}
        />
        <ServiceCard
          title="Mobile App Development"
          description="Crafting beautiful and fast cross-platform mobile apps for iOS and Android using React Native."
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>}
        />
        <ServiceCard
          title="Cloud & DevOps Solutions"
          description="Leveraging AWS and Google Cloud to build scalable infrastructure, CI/CD pipelines, and automated deployments."
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>}
        />
      </div>
    </div>
  </section>
);

// --- About Us Section ---
const AboutUsSection = ({ sectionRef }) => (
  <section id="about" ref={sectionRef} className="py-24 bg-gray-800 text-white">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6">
            About M2M Soft
          </h2>
          <p className="text-lg text-gray-300 mb-6">
            We are a passionate team of software engineers, designers, and strategists dedicated to helping businesses innovate and grow. Our philosophy is simple: listen, collaborate, and deliver excellence.
          </p>
          <p className="text-lg text-gray-300 mb-8">
            With years of experience in diverse industries, we understand the challenges businesses face and build tailored solutions that are not just functional, but also provide a competitive edge.
          </p>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 text-lg font-semibold text-gray-900 bg-cyan-400 rounded-md hover:bg-cyan-300 transition-all duration-300 shadow-lg shadow-cyan-500/30 transform hover:scale-105"
          >
            Let's Talk
            <ChevronRightIcon />
          </a>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute -top-4 -left-4 w-full h-full bg-cyan-500/20 rounded-xl transform rotate-6"></div>
            <img 
              src="https://placehold.co/600x400/0F172A/14B8A6?text=Our+Team&font=inter" 
              alt="M2M Soft Team" 
              className="relative w-full rounded-xl shadow-2xl"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/0F172A/FFFFFF?text=Image+Not+Found'; }}
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Tech Stack Section ---
const TechStackSection = ({ sectionRef }) => {
  // **MODIFIED:** Now an array of objects with names and URLs
  const techStack = [
    { name: "React", url: "https://react.dev/" },
    { name: "Node.js", url: "https://nodejs.org/" },
    { name: "Python", url: "https://www.python.org/" },
    { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "AWS", url: "https://aws.amazon.com/" },
    { name: "Google Cloud", url: "https://cloud.google.com/" },
    { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
    { name: "MongoDB", url: "https://www.mongodb.com/" },
    { name: "PostgreSQL", url: "https://www.postgresql.org/" },
    { name: "Next.js", url: "https://nextjs.org/" },
    { name: "Vite", url: "https://vitejs.dev/" },
    { name: "Firebase", url: "https://firebase.google.com/" },
  ];

  return (
    <section id="technologies" ref={sectionRef} className="py-24 bg-gray-900 text-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
            Our Technology Stack
          </h2>
          <p className="max-w-xl mx-auto text-lg text-gray-400 mt-4">
            We use cutting-edge technologies to build modern solutions.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {techStack.map((tech) => (
            // **MODIFIED:** Wrapped in an <a> tag
            <a
              key={tech.name}
              href={tech.url}
              target="_blank" // Opens in a new tab
              rel="noopener noreferrer" // Security best practice for new tabs
              className="bg-gray-800/50 py-3 px-6 rounded-lg border border-gray-700/50
                         text-lg font-medium text-gray-300
                         transition-all duration-300
                         hover:text-cyan-400 hover:border-cyan-500/50
                         hover:shadow-lg hover:shadow-cyan-900/30
                         transform hover:scale-105" // Added scale on hover
            >
              {tech.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Contact Section ---
const ContactSection = ({ sectionRef }) => (
  <section id="contact" ref={sectionRef} className="py-24 bg-gray-800 text-white">
    <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
          Get in Touch
        </h2>
        <p className="max-w-xl mx-auto text-lg text-gray-400 mt-4">
          Have a project in mind? We'd love to hear about it.
        </p>
      </div>
      <form className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
          <input
            type="text"
            id="name"
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="Your Name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
          <input
            type="email"
            id="email"
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
          <textarea
            id="message"
            rows={5}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="Tell us about your project..."
          ></textarea>
        </div>
        <div className="text-center">
          <button
            type="submit"
            className="w-full sm:w-auto px-10 py-3 text-lg font-semibold text-gray-900 bg-cyan-400 rounded-md hover:bg-cyan-300 transition-all duration-300 shadow-lg shadow-cyan-500/30 transform hover:scale-105"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  </section>
);

// --- Footer Component ---
const Footer = () => (
  <footer className="py-12 bg-gray-900 text-gray-400 border-t border-cyan-500/20">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
      <p className="text-lg">
        Designed & Built with love by Sreeja ❤️
      </p>
      <p className="text-sm mt-2">
        © {new Date().getFullYear()} M2M Soft. All rights reserved.
      </p>
    </div>
  </footer>
);

// --- Custom Hook for Intersection Observer ---
const useFadeIn = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const sections = [useRef(null), useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({ ...prev, [entry.target.id]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 } // Trigger when 10% of the section is visible
    );

    sections.forEach((sectionRef) => {
      if (sectionRef.current) {
        observer.observe(sectionRef.current);
      }
    });

    // Cleanup observer on component unmount
    return () => {
      sections.forEach((sectionRef) => {
        if (sectionRef.current) {
          observer.unobserve(sectionRef.current);
        }
      });
    };
  }, [sections]);

  return [sections, visibleSections];
};


// --- Main App Component ---
export default function App() {
  const [refs, visibleSections] = useFadeIn();
  const [servicesRef, aboutRef, techRef, contactRef] = refs;

  return (
    <div className="font-sans bg-gray-900">
      <Header />
      <main>
        <HeroSection />
        
        {/* Pass refs and visibility state to sections */}
        <div id="services-wrapper" className={visibleSections['services'] ? 'animate-fade-in-up' : 'opacity-0'}>
          <ServicesSection sectionRef={servicesRef} />
        </div>
        
        <div id="about-wrapper" className={visibleSections['about'] ? 'animate-fade-in-up' : 'opacity-0'}>
          <AboutUsSection sectionRef={aboutRef} />
        </div>
        
        <div id="technologies-wrapper" className={visibleSections['technologies'] ? 'animate-fade-in-up' : 'opacity-0'}>
          <TechStackSection sectionRef={techRef} />
        </div>
        
        <div id="contact-wrapper" className={visibleSections['contact'] ? 'animate-fade-in-up' : 'opacity-0'}>
          <ContactSection sectionRef={contactRef} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
