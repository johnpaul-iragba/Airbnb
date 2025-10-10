import React, { useState, useEffect } from 'react';
import { propertyService } from '../services/api';
import PropertyCard from '../components/Properties/PropertyCard';
import { FaHome, FaShieldAlt, FaUsers } from 'react-icons/fa';
import { MdTrendingUp } from 'react-icons/md'; 
import { motion } from 'framer-motion';
import './Home.css';

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    const data = await propertyService.getAll();
    setProperties(data.slice(0, 6));
    setLoading(false);
  };

  // Motion variants for sections
  const sectionVariant = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 0.8, ease: [0.42, 0, 0.58, 1] } // easeInOut
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <motion.section
        className="hero"
        variants={sectionVariant}
        initial="hidden"
        animate="visible"
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            Find Your Dream <span className="highlight">Property</span>
          </h1>
          <p className="hero-subtitle">
            Discover the perfect place to call home from our exclusive collection
          </p>
        </div>
      </motion.section>

      {/* Featured Properties */}
      <motion.section
        className="featured-section"
        variants={sectionVariant}
        initial="hidden"
        animate="visible"
      >
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Featured Properties</h2>
              <p>Handpicked properties for you</p>
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading properties...</div>
          ) : (
            <div className="properties-grid">
              {properties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="features-section"
        variants={sectionVariant}
        initial="hidden"
        animate="visible"
      >
        <div className="container">
          <div className="section-header centered">
            <h2>Why Choose EstateHub?</h2>
            <p>We make finding and listing properties simple and efficient</p>
          </div>

          <div className="features-grid">
            <motion.div whileHover={{ scale: 1.05 }} className="feature-card">
              <div className="feature-icon" style={{backgroundColor: '#dbeafe'}}>
                <FaHome style={{color: '#2563eb'}} />
              </div>
              <h3>Wide Selection</h3>
              <p>Thousands of properties to choose from</p>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} className="feature-card">
              <div className="feature-icon" style={{backgroundColor: '#dbeafe'}}>
                <MdTrendingUp style={{color: '#2563eb'}} />
              </div>
              <h3>Best Prices</h3>
              <p>Competitive pricing for all budgets</p>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} className="feature-card">
              <div className="feature-icon" style={{backgroundColor: '#dcfce7'}}>
                <FaShieldAlt style={{color: '#16a34a'}} />
              </div>
              <h3>Secure Platform</h3>
              <p>Your data and transactions are protected</p>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} className="feature-card">
              <div className="feature-icon" style={{backgroundColor: '#f3e8ff'}}>
                <FaUsers style={{color: '#9333ea'}} />
              </div>
              <h3>Expert Support</h3>
              <p>Dedicated team to help you</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="cta-section"
        variants={sectionVariant}
        initial="hidden"
        animate="visible"
      >
        <div className="container">
          <h2>Ready to Find Your Perfect Property?</h2>
          <p>Join thousands of happy clients who found their dream homes through EstateHub</p>
        </div>
      </motion.section>
    </div>
  );
}
