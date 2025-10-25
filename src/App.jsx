import React, { useState, useEffect, useRef } from 'react';

// --- Helper Components ---

const ServiceCard = ({ icon, title, description }) => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-cyan-500/50 hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-2">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-cyan-500 text-white mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </div>
);

const TechIcon = ({ children }) => (
    <div className="bg-gray-800 p-4 rounded-full flex items-center justify-center h-20 w-20 transform hover:scale-110 transition-transform duration-300">
        {children}
    </div>
);

const ScrollingLogos = () => {
    const logos = [
        'React', 'JavaScript', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'Vite'
    ];
    const duplicatedLogos = [...logos, ...logos];

    return (
        <div className="w-full overflow-x-hidden py-8 bg-black bg-opacity-30 backdrop-blur-sm">
            <div className="flex animate-scroll">
                {duplicatedLogos.map((logo, index) => (
                    <div key={index} className="flex-shrink-0 mx-8 flex items-center">
                        <span className="text-gray-300 text-2xl font-semibold tracking-wider">{logo}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Main App Component ---

export default function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const sectionsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in-up');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const currentSections = sectionsRef.current;
        currentSections.forEach((section) => {
            if (section) {
                observer.observe(section);
            }
        });

        return () => {
            currentSections.forEach((section) => {
                if (section) {
                    observer.unobserve(section);
                }
            });
        };
    }, []);

    const addToRefs = (el) => {
        if (el && !sectionsRef.current.includes(el)) {
            sectionsRef.current.push(el);
        }
    };

    return (
        <div className="bg-gray-900 text-white font-sans antialiased">
            {/* Header */}
            <header className="bg-gray-900 bg-opacity-70 backdrop-blur-md sticky top-0 z-50">
                <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <a href="#" className="text-2xl font-bold text-cyan-400">M2MSoft</a>
                    <div className="hidden md:flex items-center space-x-8">
                        {['Home', 'Services', 'About', 'Contact'].map(item => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">{item}</a>
                        ))}
                    </div>
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path></svg>
                    </button>
                </nav>
                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-gray-800">
                        {['Home', 'Services', 'About', 'Contact'].map(item => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="block py-2 px-4 text-sm hover:bg-gray-700" onClick={() => setIsMenuOpen(false)}>{item}</a>
                        ))}
                    </div>
                )}
            </header>

            {/* Hero Section */}
            <main id="home" className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="absolute inset-0 z-0" style={{ backgroundImage: `radial-gradient(circle, rgba(22, 78, 99, 0.3) 0%, rgba(17, 24, 39, 0) 60%)` }}></div>
                <div className="relative z-10 animate-fade-in-down">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
                        Innovative <span className="text-cyan-400">Digital Solutions</span> for a Modern World
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                        We transform your ideas into reality with cutting-edge technology, creative design, and a passion for excellence.
                    </p>
                    <a href="#contact" className="bg-cyan-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30">
                        Get Started
                    </a>
                </div>
                <div className="absolute bottom-0 left-0 right-0 z-20">
                    <ScrollingLogos />
                </div>
            </main>

            {/* Services Section */}
            <section id="services" ref={addToRefs} className="py-20 bg-gray-900 fade-in-section">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ServiceCard icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>} title="Web Development" description="Crafting responsive, high-performance websites and web applications tailored to your business needs." />
                        <ServiceCard icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>} title="Mobile App Development" description="Building intuitive and engaging native and cross-platform mobile apps for iOS and Android." />
                        <ServiceCard icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>} title="UI/UX Design" description="Designing beautiful, user-centric interfaces that provide seamless user experiences." />
                    </div>
                </div>
            </section>
            
            {/* About Us Section */}
            <section id="about" ref={addToRefs} className="py-20 bg-gray-800 fade-in-section">
                <div className="container mx-auto px-6 text-center">
                     <h2 className="text-4xl font-bold text-center mb-8">About Us</h2>
                     <p className="text-lg text-gray-300 max-w-4xl mx-auto">
                        M2MSoft is a team of passionate developers, designers, and strategists dedicated to delivering high-quality digital products. We believe in the power of technology to solve problems and drive growth. Our collaborative approach ensures we understand your vision and deliver solutions that exceed expectations.
                    </p>
                </div>
            </section>

            {/* Tech Stack Section */}
            <section id="tech" ref={addToRefs} className="py-20 bg-gray-900 fade-in-section">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-12">Technologies We Use</h2>
                    <div className="flex flex-wrap justify-center items-center gap-8">
                        <TechIcon>
                            <svg className="h-10 w-10 text-cyan-400" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>React</title><path fill="currentColor" d="M12.001 2C6.478 2 2.001 6.477 2.001 12c0 5.522 4.477 10 10 10 5.523 0 10-4.478 10-10S17.524 2 12.001 2zM12 4.025c4.475 0 8.083 3.532 8.083 7.892 0 1.565-.47 3.01-1.258 4.257l-1.48-2.61a3.67 3.67 0 00-1.2-1.683c-.352-.224-.744-.37-1.162-.433-.42-.064-.84-.033-1.24.088-.4.12-.78.33-1.12.61-.342.28-.63.63-.853 1.02-.223.39-.37.82-.434 1.27-.063.45-.031.9.088 1.34.12.44.33.86.61 1.24.28.38.63.71 1.02.97.39.26.82.45 1.27.56.45.11.9.13 1.34.06.44-.07.86-.22 1.24-.45l1.525 2.678A7.95 7.95 0 0112 19.975c-4.475 0-8.083-3.532-8.083-7.892s3.608-7.892 8.083-7.892z"/></svg>
                        </TechIcon>
                        <TechIcon>
                            <svg className="h-10 w-10 text-yellow-400" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>JavaScript</title><path fill="currentColor" d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.82-2.015-1.931-2.691-1.139-.685-2.634-.98-4.303-.98h-1.19V9.33h1.16c1.812 0 3.144-.345 3.966-1.034.822-.69.998-1.74.453-3.155-.546-1.415-1.652-2.122-3.311-2.122-1.018 0-1.836.23-2.455.69-.619.46-1.018 1.12-1.192 1.98h-3.444c.146-1.559.84-2.812 2.084-3.759 1.244-.947 2.912-1.42 4.993-1.42 2.332 0 4.19.57 5.571 1.709 1.381 1.139 2.072 2.846 2.072 5.122 0 1.216-.248 2.24-.744 3.072-.496.832-1.272 1.488-2.328 1.968a4.53 4.53 0 01-1.018.344c.85.495 1.488 1.14 1.914 1.931a4.224 4.224 0 01.638 2.31c0 1.381-.482 2.546-1.446 3.493-1.018 1.018-2.385 1.527-4.101 1.527-2.084 0-3.744-.546-4.978-1.638-1.232-1.092-1.848-2.587-1.848-4.487h3.444c-.044.98.23 1.77.82 2.371.59.601 1.411.902 2.464.902 1.053 0 1.875-.29 2.465-.87.59-.58.885-1.411.885-2.492a2.962 2.962 0 00-.546-1.848z"/></svg>
                        </TechIcon>
                        <TechIcon>
                            <svg className="h-10 w-10 text-green-500" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Node.js</title><path fill="currentColor" d="M11.72 17.845c-1.34.018-2.643-.44-3.593-1.26l-1.48 2.05c1.323 1.02 3.02 1.62 4.88 1.63h.14c4.49 0 7.84-2.93 7.84-7.44v-5.9h-3.2v5.93c0 2.43-1.82 3.88-4.59 3.88zM8.83 2.535l-1.52 1.23c-1.34 1.09-2.18 2.69-2.18 4.4v6.07l-2.13-1.7V8.165c0-2.42 1.2-4.63 3.12-5.88l2.71-1.75v3.47z"/></svg>
                        </TechIcon>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" ref={addToRefs} className="py-20 bg-gray-800 fade-in-section">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
                    <p className="text-lg text-gray-400 mb-8">Have a project in mind? We'd love to hear from you.</p>
                    <a href="mailto:contact@m2msoft.com" className="bg-cyan-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30">
                        contact@m2msoft.com
                    </a>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 border-t border-gray-800 py-8">
                <div className="container mx-auto px-6 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} M2MSoft. All Rights Reserved.</p>
                    <p className="text-sm mt-2">Designed & Built with love by Sreeja ❤️</p>
                </div>
            </footer>
        </div>
    );
}

