import React from 'react';
// Add this import if you installed fontawesome via npm
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Link } from 'react-router-dom';

const socialLinks = [
    { href: "#", icon: <i className="fab fa-facebook-f"></i>, label: "Facebook" },
    { href: "#", icon: <i className="fab fa-twitter"></i>, label: "Twitter" },
    { href: "#", icon: <i className="fab fa-instagram"></i>, label: "Instagram" },
    { href: "#", icon: <i className="fab fa-youtube"></i>, label: "YouTube" }
];

const Footer = () => {
    const handleNavClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="bg-primary text-white mt-12">
            <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between border-b border-white/20">
                <div className="flex flex-col items-center md:items-start mb-4 md:mb-0">
                    <span className="text-2xl font-bold mb-2">Tourly</span>
                    <span className="text-sm mb-2 text-center md:text-left">
                        Explore Bangladesh with curated travel packages and guides.
                    </span>
                    <div className="flex gap-4 mt-2">
                        {socialLinks.map(link => (
                            <a
                                key={link.label}
                                href={link.href}
                                aria-label={link.label}
                                className="text-white hover:text-gray-300 text-xl"
                                target="_blank" rel="noopener noreferrer"
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>
                </div>
                <div className="flex gap-4 flex-wrap justify-center md:justify-end">
                    <Link to="/" className="hover:underline" onClick={handleNavClick}>Home</Link>
                    <Link to="/about" className="hover:underline" onClick={handleNavClick}>About</Link>
                    <Link to="/destination" className="hover:underline" onClick={handleNavClick}>Destinations</Link>
                    <Link to="/pakages" className="hover:underline" onClick={handleNavClick}>Pakages</Link>
                    <Link to="/contact" className="hover:underline" onClick={handleNavClick}>Contact</Link>
                </div>
            </div>
            {/* Contact Us Section */}
            <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between border-b border-white/10">
                <div className="w-full md:w-auto flex flex-col items-center md:items-start">
                    <span className="font-semibold text-lg mb-1">Contact Us</span>
                    <span className="text-sm">Email: <a href="mailto:info@tourly.com" className="underline hover:text-gray-300">info@tourly.com</a></span>
                    <span className="text-sm">Phone: <a href="tel:+880123456789" className="underline hover:text-gray-300">+880 1234 56789</a></span>
                </div>
            </div>
            <div className="text-center py-4 text-sm bg-primary/90">
                &copy; {new Date().getFullYear()} Tourly. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;