// Mock database
let properties = [
  {
    id: 1,
    title: "Luxury Penthouse with Ocean View",
    description: "Stunning 3-bedroom penthouse with panoramic ocean views...",
    property_type: "penthouse",
    listing_type: "sale",
    price: 2500000,
    location: "1500 Ocean Drive, Miami Beach, FL",
    city: "Miami",
    bedrooms: 3,
    bathrooms: 3.5,
    area_sqft: 3200,
    images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"],
    amenities: ["Ocean View", "Pool", "Gym"],
    is_featured: true,
    status: "available",
    created_date: new Date().toISOString()
  },
  {
    id: 2,
    title: "Modern Downtown Apartment",
    description: "Beautiful 2-bedroom apartment in downtown...",
    property_type: "apartment",
    listing_type: "rent",
    price: 2800,
    location: "450 Main Street, Downtown",
    city: "New York",
    bedrooms: 2,
    bathrooms: 2,
    area_sqft: 1100,
    images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"],
    amenities: ["Balcony", "Parking"],
    is_featured: true,
    status: "available",
    created_date: new Date().toISOString()
  }
  // Add more...
];

let inquiries = [];

export const propertyService = {
  getAll: () => {
    return Promise.resolve([...properties]);
  },

  getById: (id) => {
    const property = properties.find(p => p.id === parseInt(id));
    return Promise.resolve(property);
  },

  create: (propertyData) => {
    const newProperty = {
      id: Date.now(),
      ...propertyData,
      status: 'available',
      created_date: new Date().toISOString()
    };
    properties.push(newProperty);
    return Promise.resolve(newProperty);
  },

  filter: (filters) => {
    let filtered = [...properties];
    
    if (filters.location) {
      filtered = filtered.filter(p => 
        p.location.toLowerCase().includes(filters.location.toLowerCase()) ||
        p.city?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(p => p.property_type === filters.type);
    }

    if (filters.listingType && filters.listingType !== 'all') {
      filtered = filtered.filter(p => p.listing_type === filters.listingType);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(p => p.price >= parseFloat(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.price <= parseFloat(filters.maxPrice));
    }
    
    return Promise.resolve(filtered);
  }
};

export const inquiryService = {
  create: (inquiryData) => {
    const newInquiry = {
      id: Date.now(),
      ...inquiryData,
      status: 'pending',
      created_date: new Date().toISOString()
    };
    inquiries.push(newInquiry);
    return Promise.resolve(newInquiry);
  },

  getAll: () => {
    return Promise.resolve([...inquiries]);
  }
};
