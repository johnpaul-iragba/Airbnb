import React, { useState } from 'react';
import './AddProperty.css';
import { FaHome, FaBed, FaBath, FaUsers, FaWifi, FaTv, FaSnowflake, FaUtensils, FaCamera } from 'react-icons/fa';

export default function AddProperty() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    address: '',
    type: '',
    bedrooms: '',
    bathrooms: '',
    guests: '',
    amenities: [],
    price: '',
    cleaningFee: '',
    images: [],
  });

  const amenitiesList = [
    { name: 'Wi-Fi', icon: <FaWifi /> },
    { name: 'TV', icon: <FaTv /> },
    { name: 'Air Conditioning', icon: <FaSnowflake /> },
    { name: 'Kitchen', icon: <FaUtensils /> },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleAmenity = (name) => {
    setFormData((prev) => {
      const amenities = prev.amenities.includes(name)
        ? prev.amenities.filter((a) => a !== name)
        : [...prev.amenities, name];
      return { ...prev, amenities };
    });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({ ...prev, images: files }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Property submitted successfully! 🎉');
    console.log(formData);
  };

  return (
    <div className="add-property">
      <div className="container">
        <h1 className="page-title">List Your Property</h1>
        <p className="page-subtitle">Fill in the details below to create your new listing.</p>

        <form className="property-form" onSubmit={handleSubmit}>
          {/* BASIC DETAILS */}
          <section className="form-section">
            <h2>Basic Details</h2>

            <div className="form-grid">
              <div className="form-group">
                <label>Property Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Cozy 2BR Apartment in Lagos"
                  required
                />
              </div>

              <div className="form-group full">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your property..."
                  rows="4"
                  required
                ></textarea>
              </div>

              <div className="form-group full">
                <label>Address / Location</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="e.g. 15 Admiralty Way, Lekki, Lagos"
                  required
                />
              </div>

              <div className="form-group">
                <label>Property Type</label>
                <select name="type" value={formData.type} onChange={handleChange} required>
                  <option value="">Select type</option>
                  <option value="Apartment">Apartment</option>
                  <option value="House">House</option>
                  <option value="Villa">Villa</option>
                  <option value="Cabin">Cabin</option>
                </select>
              </div>

              <div className="form-group">
                <label><FaBed /> Bedrooms</label>
                <input
                  type="number"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label><FaBath /> Bathrooms</label>
                <input
                  type="number"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label><FaUsers /> Guests</label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>
            </div>
          </section>

          {/* AMENITIES */}
          <section className="form-section">
            <h2>Amenities</h2>
            <div className="amenities-grid">
              {amenitiesList.map((a) => (
                <button
                  type="button"
                  key={a.name}
                  className={`amenity-btn ${
                    formData.amenities.includes(a.name) ? 'active' : ''
                  }`}
                  onClick={() => toggleAmenity(a.name)}
                >
                  {a.icon} {a.name}
                </button>
              ))}
            </div>
          </section>

          {/* PHOTOS */}
          <section className="form-section">
            <h2>Photos</h2>
            <div className="upload-box">
              <FaCamera className="camera-icon" />
              <label htmlFor="image-upload" className="upload-label">
                Upload Photos
              </label>
              <input
                id="image-upload"
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
              />
              {formData.images.length > 0 && (
                <p>{formData.images.length} file(s) selected</p>
              )}
            </div>
          </section>

          {/* PRICING */}
          <section className="form-section">
            <h2>Pricing & Availability</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>Price per night (₦)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Cleaning Fee (₦)</label>
                <input
                  type="number"
                  name="cleaningFee"
                  value={formData.cleaningFee}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* SUBMIT BUTTONS */}
          <div className="form-actions">
            <button type="button" className="btn-secondary">
              Save Draft
            </button>
            <button type="submit" className="btn-primary">
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
