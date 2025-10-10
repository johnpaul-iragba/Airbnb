import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import './PropertyCard.css';

export default function PropertyCard({ property }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const mainImage = property.images?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80";

  return (
    <Link to={`/property/${property.id}`} className="property-card">
      <div className="property-image">
        <img src={mainImage} alt={property.title} />
        <div className="property-badges">
          <span className="badge badge-listing">
            {property.listing_type === "sale" ? "For Sale" : "For Rent"}
          </span>
          {property.is_featured && (
            <span className="badge badge-featured">Featured</span>
          )}
        </div>
        <div className="property-price">
          {formatPrice(property.price)}
          {property.listing_type === "rent" && <span className="period">/month</span>}
        </div>
      </div>
      <div className="property-content">
        <h3 className="property-title">{property.title}</h3>
        <div className="property-location">
          <FaMapMarkerAlt />
          <span>{property.location}</span>
        </div>
        <div className="property-features">
          <div className="feature">
            <FaBed />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="feature">
            <FaBath />
            <span>{property.bathrooms} Baths</span>
          </div>
          {property.area_sqft && (
            <div className="feature">
              <FaRulerCombined />
              <span>{property.area_sqft} sqft</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
