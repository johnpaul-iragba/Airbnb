// import React, { useState } from "react";
// import { propertyService } from "../services/api";
// import PropertyCard from "../components/Properties/PropertyCard";
// import "./Search.css";

// export default function Search() {
//   const [filters, setFilters] = useState({
//     location: "",
//     type: "all",
//     listingType: "all",
//     minPrice: "",
//     maxPrice: "",
//   });
//   const [properties, setProperties] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFilters({ ...filters, [e.target.name]: e.target.value });
//   };

//   const handleSearch = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const data = await propertyService.filter(filters);
//     setProperties(data);
//     setLoading(false);
//   };

//   return (
//     <div className="search-page">
//       {/* Search Filters */}
//       <form className="search-filters" onSubmit={handleSearch}>
//         <input
//           type="text"
//           name="location"
//           placeholder="Enter location..."
//           value={filters.location}
//           onChange={handleChange}
//         />
//         <select name="type" value={filters.type} onChange={handleChange}>
//           <option value="all">All Types</option>
//           <option value="apartment">Apartment</option>
//           <option value="house">House</option>
//           <option value="villa">Villa</option>
//           <option value="penthouse">Penthouse</option>
//         </select>
//         <select
//           name="listingType"
//           value={filters.listingType}
//           onChange={handleChange}
//         >
//           <option value="all">All Listings</option>
//           <option value="sale">For Sale</option>
//           <option value="rent">For Rent</option>
//         </select>
//         <input
//           type="number"
//           name="minPrice"
//           placeholder="Min Price"
//           value={filters.minPrice}
//           onChange={handleChange}
//         />
//         <input
//           type="number"
//           name="maxPrice"
//           placeholder="Max Price"
//           value={filters.maxPrice}
//           onChange={handleChange}
//         />
//         <button type="submit" className="btn-search">
//           Search
//         </button>
//       </form>

//       {/* Results Section */}
//       <div className="search-results container">
//         {loading ? (
//           <p className="loading">Searching properties...</p>
//         ) : properties.length > 0 ? (
//           <div className="properties-grid">
//             {properties.map((property) => (
//               <PropertyCard key={property.id} property={property} />
//             ))}
//           </div>
//         ) : (
//           <p className="no-results">No properties found. Try adjusting filters.</p>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { propertyService } from "../services/api";
import PropertyCard from "../components/Properties/PropertyCard";
import "./Search.css";

export default function Search() {
  const [filters, setFilters] = useState({
    location: "",
    type: "all",
    listingType: "all",
    minPrice: "",
    maxPrice: "",
  });

  const [sortBy, setSortBy] = useState("newest");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load all properties initially
  useEffect(() => {
    fetchProperties();
  }, []);

  // Refetch properties whenever filters or sortBy change
  useEffect(() => {
    fetchProperties();
  }, [filters, sortBy]);

  const fetchProperties = async () => {
    setLoading(true);
    let data = await propertyService.filter(filters);

    // Sorting
    if (sortBy === "priceLow") {
      data.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHigh") {
      data.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      data.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    }

    setProperties(data);
    setLoading(false);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  return (
    <div className="search-page">
      {/* Filters & Sort */}
      <div className="filters-container">
        <div className="filters">
          <input
            type="text"
            name="location"
            placeholder="Enter location..."
            value={filters.location}
            onChange={handleFilterChange}
          />
          <select name="type" value={filters.type} onChange={handleFilterChange}>
            <option value="all">All Types</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="villa">Villa</option>
            <option value="penthouse">Penthouse</option>
          </select>
          <select
            name="listingType"
            value={filters.listingType}
            onChange={handleFilterChange}
          >
            <option value="all">All Listings</option>
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
          <input
            type="number"
            name="minPrice"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={handleFilterChange}
          />
          <input
            type="number"
            name="maxPrice"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={handleFilterChange}
          />
        </div>

        <div className="sort">
          <label>Sort by:</label>
          <select value={sortBy} onChange={handleSortChange}>
            <option value="newest">Newest</option>
            <option value="priceLow">Price: Low → High</option>
            <option value="priceHigh">Price: High → Low</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="search-results container">
        {loading ? (
          <p className="loading">Loading properties...</p>
        ) : properties.length > 0 ? (
          <div className="properties-grid">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="no-results">No properties found. Try adjusting filters.</p>
        )}
      </div>
    </div>
  );
}
