import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaBuilding, FaPlusCircle, FaBars, FaTimes } from 'react-icons/fa';
import Chatbot from "../Layout/Chatbot";
import { motion } from 'framer-motion';
import './Layout.css';

export default function Layout({ children }) {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="layout">
            {/* Navigation */}
            <motion.nav
                className="navbar"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <div className="container">
                    <div className="navbar-content">
                        {/* Logo */}
                        <Link to="/" className="logo">
                            <FaBuilding className="logo-icon" />
                            <span className="logo-text">EstateHub</span>
                        </Link>

                        {/* Hamburger (mobile only) */}
                        <button
                            className="menu-toggle"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>

                        {/* Navigation Links */}
                        <motion.div
                            className={`nav-links ${menuOpen ? 'open' : ''}`}
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            {[
                                { to: '/', icon: <FaHome />, text: 'Home' },
                                { to: '/search', text: 'Browse' },
                                { to: '/my-properties', text: 'My Listings' },
                            ].map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.to}
                                    className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.icon && link.icon} {link.text}
                                </Link>
                            ))}
                            <Link
                                to="/add-property"
                                className="btn btn-primary"
                                onClick={() => setMenuOpen(false)}
                            >
                                <FaPlusCircle /> List Property
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </motion.nav>

            {/* Main Content */}
            <motion.main
                className="main-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                {children}
            </motion.main>

            {/* Footer */}
            <motion.footer
                className="footer"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <div className="logo">
                                <FaBuilding className="logo-icon" />
                                <span className="logo-text">EstateHub</span>
                            </div>
                            <p>Your trusted platform for finding and listing premium properties.</p>
                        </div>
                        <div className="footer-section">
                            <h3>Quick Links</h3>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/search">Browse Properties</Link></li>
                                <li><Link to="/add-property">List Property</Link></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h3>Property Types</h3>
                            <ul>
                                <li>Apartments</li>
                                <li>Houses</li>
                                <li>Villas</li>
                                <li>Penthouses</li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2025 EstateHub. All rights reserved.</p>
                    </div>
                </div>
            </motion.footer>

            {/* Chatbot */}
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                <Chatbot />
            </motion.div>
        </div>
    );
};
