// Local demonstration storage. Replace this module with authenticated server APIs for production.
const KEY = 'estatehub-v2-properties';
const INQUIRIES = 'estatehub-v2-inquiries';
const SAVED = 'estatehub-v2-saved';
const photos = {
  penthouse: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1400&q=85',
  apartment: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=85',
  villa: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85',
  house: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=85'
};
const seed = [
  {id:1,title:'Luxury Penthouse with Ocean View',description:'A spacious three-bedroom residence with contemporary interiors and ocean views.',property_type:'penthouse',listing_type:'sale',price:2500000,currency:'USD',location:'1500 Ocean Drive, Miami Beach, FL',city:'Miami',bedrooms:3,bathrooms:3.5,area_sqft:3200,images:[photos.penthouse],amenities:['Ocean view','Pool','Gym'],status:'available',is_featured:true,created_date:'2025-10-08'},
  {id:2,title:'Modern Downtown Apartment',description:'A light-filled two-bedroom apartment with a relaxed living area and modern finishes.',property_type:'apartment',listing_type:'rent',period:'month',price:2800,currency:'USD',location:'Downtown, New York',city:'New York',bedrooms:2,bathrooms:2,area_sqft:1100,images:[photos.apartment],amenities:['Balcony','Parking'],status:'available',is_featured:true,created_date:'2025-10-09'},
  {id:3,title:'Cozy 2BR Apartment in Lagos',description:'A comfortable base for exploring Lekki. Enjoy a private kitchen and room to unwind.',property_type:'apartment',listing_type:'rent',period:'night',price:245000,currency:'NGN',location:'Lekki, Lagos',city:'Lagos',bedrooms:2,bathrooms:2,guests:4,images:[photos.house],amenities:['Wi-Fi','Kitchen'],owner:true,status:'available',created_date:'2025-10-08'},
  {id:4,title:'Luxury Beachfront Villa',description:'A spacious villa in Victoria Island.',property_type:'villa',listing_type:'rent',period:'night',price:1250000,currency:'NGN',location:'Victoria Island, Lagos',city:'Lagos',bedrooms:4,bathrooms:3,guests:8,images:[photos.villa],amenities:['Pool','Kitchen'],owner:true,status:'draft',created_date:'2025-09-21'}
];
const read = (key, fallback) => {try {const value=localStorage.getItem(key); return value?JSON.parse(value):fallback;} catch {return fallback;}};
const write = (key,value) => {localStorage.setItem(key,JSON.stringify(value)); return value;};
const all = () => read(KEY,seed);
export const formatPrice = p => new Intl.NumberFormat(p.currency==='NGN'?'en-NG':'en-US',{style:'currency',currency:p.currency||'USD',maximumFractionDigits:0}).format(p.price);
export const pricePeriod = p => p.listing_type==='rent' ? ' / '+(p.period||'month') : '';
export const propertyService = {
  getAll: async()=>all().filter(p=>p.status==='available'),
  getMine: async()=>all().filter(p=>p.owner),
  getById: async id=>all().find(p=>String(p.id)===String(id)),
  create: async data=>{const p={...data,id:Date.now(),owner:true,created_date:new Date().toISOString()};write(KEY,[...all(),p]);return p;},
  update: async(id,data)=>{const p=all().find(p=>String(p.id)===String(id)&&p.owner);if(!p)throw Error('Listing not found');const updated={...p,...data,id:p.id};write(KEY,all().map(x=>x.id===p.id?updated:x));return updated;},
  remove: async id=>write(KEY,all().filter(p=>!(String(p.id)===String(id)&&p.owner))),
  filter: async f=>all().filter(p=>p.status==='available'&&(!f.location||[p.location,p.city,p.title].some(x=>(x||'').toLowerCase().includes(f.location.trim().toLowerCase())))&&(!f.type||f.type==='all'||p.property_type===f.type)&&(!f.listingType||f.listingType==='all'||p.listing_type===f.listingType)&&(!f.currency||p.currency===f.currency)&&(!f.period||p.period===f.period)&&(!f.minPrice||p.price>=Number(f.minPrice))&&(!f.maxPrice||p.price<=Number(f.maxPrice)))
};
export const inquiryService = {
  create: async data=>{const item={...data,id:Date.now(),status:'pending',created_date:new Date().toISOString()};write(INQUIRIES,[...read(INQUIRIES,[]),item]);return item;},
  getAll: async()=>read(INQUIRIES,[])
};
export const savedService = {
  getAll:()=>read(SAVED,[]),
  toggle:id=>{const ids=read(SAVED,[]);return write(SAVED,ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]);}
};
export {photos};
