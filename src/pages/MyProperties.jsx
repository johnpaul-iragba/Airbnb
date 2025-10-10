import React from 'react';
import { FaEdit, FaTrash, FaCalendarAlt, FaEye, FaToggleOn, FaToggleOff } from 'react-icons/fa';
import './MyProperties.css';

export default function MyProperties() {
  // Example dummy data — later you can replace this with real API data
  const listings = [
    {
      id: 1,
      title: 'Cozy 2BR Apartment in Lagos',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      location: 'Lekki, Lagos',
      price: 245000,
      status: 'Active',
      dateUpdated: 'Oct 8, 2025',
      views: 132,
    },
    {
      id: 2,
      title: 'Luxury Beachfront Villa',
      image: 'https://images.unsplash.com/photo-1600585153932-03a1e24bd8e0',
      location: 'Victoria Island, Lagos',
      price: 1250000,
      status: 'Inactive',
      dateUpdated: 'Sept 21, 2025',
      views: 89,
    },
  ];

  return (
    <div className="my-listings">
      <div className="container">
        <h1 className="page-title">My Listings</h1>
        <p className="page-subtitle">Manage your listed properties — edit, unpublish, or delete them.</p>

        <div className="listings-grid">
          {listings.map((listing) => (
            <div className="listing-card" key={listing.id}>
              <img src={listing.image} alt={listing.title} className="listing-image" />

              <div className="listing-content">
                <h2 className="listing-title">{listing.title}</h2>
                <p className="listing-location">{listing.location}</p>
                <p className="listing-price">₦{listing.price.toLocaleString()}</p>
                <p className={`listing-status ${listing.status.toLowerCase()}`}>
                  {listing.status}
                </p>
                <p className="listing-date">Last updated: {listing.dateUpdated}</p>
              </div>

              <div className="listing-actions">
                <button className="btn-icon edit">
                  <FaEdit /> Edit
                </button>
                <button className="btn-icon bookings">
                  <FaCalendarAlt /> Bookings
                </button>
                <button className="btn-icon toggle">
                  {listing.status === 'Active' ? <FaToggleOn /> : <FaToggleOff />}
                  {listing.status === 'Active' ? 'Unpublish' : 'Publish'}
                </button>
                <button className="btn-icon delete">
                  <FaTrash /> Delete
                </button>
              </div>

              <div className="listing-stats">
                <FaEye /> {listing.views} views
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
