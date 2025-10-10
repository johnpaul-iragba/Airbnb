import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMapMarkerAlt,
  FaArrowLeft,
} from "react-icons/fa";
import "./PropertyDetails.css";

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  // Sample static data
  useEffect(() => {
    const sampleProperty = {
      id,
      title: "Modern Beachfront Villa",
      location: "Malibu, California",
      price: 2450000,
      listing_type: "sale",
      bedrooms: 4,
      bathrooms: 3,
      area_sqft: 3500,
      description:
        "Experience modern luxury in this stunning beachfront villa. Featuring panoramic ocean views, open-concept design, infinity pool, and direct beach access. A true architectural masterpiece that combines serenity and sophistication.",
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
        "https://images.unsplash.com/photo-1599423300746-b62533397364?w=1600&q=80",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1600&q=80",
      ],
    };
    setProperty(sampleProperty);
  }, [id]);

  if (!property) return <div className="loading">Loading property details...</div>;

  return (
    <div className="property-page">
      <div className="property-container">
        {/* Back link */}
        <Link to="/search" className="back-btn">
          <FaArrowLeft /> Back
        </Link>

        {/* Header */}
        <div className="property-header">
          <h1>{property.title}</h1>
          <p className="property-location">
            <FaMapMarkerAlt /> {property.location}
          </p>
        </div>

        {/* Gallery */}
        <div className="property-gallery">
          {property.images.map((img, i) => (
            <img key={i} src={img} alt={`property-${i}`} />
          ))}
        </div>

        {/* Info Section */}
        <div className="property-info">
          <div className="property-price">
            ${property.price.toLocaleString()}{" "}
            <span>{property.listing_type === "rent" ? "/month" : "For Sale"}</span>
          </div>

          <div className="property-features">
            <div>
              <FaBed /> {property.bedrooms} Beds
            </div>
            <div>
              <FaBath /> {property.bathrooms} Baths
            </div>
            <div>
              <FaRulerCombined /> {property.area_sqft} sqft
            </div>
          </div>

          <p className="property-description">{property.description}</p>
        </div>

        {/* Contact */}
        <div className="contact-card">
          <h2>Interested in this property?</h2>
          <p>Schedule a private tour or talk with an agent today.</p>
          <button className="contact-btn">Contact Agent</button>
        </div>
      </div>
    </div>
  );
}
