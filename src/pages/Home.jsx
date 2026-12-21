import React,{useEffect,useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {motion,useReducedMotion} from 'framer-motion';
import {FiArrowRight,FiSearch,FiMapPin,FiHome,FiKey} from 'react-icons/fi';
import {propertyService,photos} from '../services/api';
import PropertyCard from '../components/Properties/PropertyCard';
export default function Home(){
 const [items,setItems]=useState([]); const [where,setWhere]=useState('');const [type,setType]=useState('');const navigate=useNavigate(); const reduce=useReducedMotion();
 useEffect(()=>{propertyService.getAll().then(setItems);},[]);
 const reveal=reduce?{}:{initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.12},transition:{duration:.5}};
 function search(e){e.preventDefault();navigate('/search?'+new URLSearchParams({location:where,listingType:type}));}
 return <><section className="hero shell"><div className="hero-copy"><span className="eyebrow">A better way to find a home</span><h1>Somewhere<br/>you belong<span>.</span></h1><p>From a weekend away to a place of your own. Find remarkable spaces in the places you love.</p><Link className="text-link" to="/search">Explore all properties <FiArrowRight/></Link></div><div className="hero-photo" style={{backgroundImage:'url('+photos.villa+')'}} role="img" aria-label="Contemporary home with landscaped garden"><div className="photo-caption">Spaces worth discovering.</div></div>
 <form className="hero-search" onSubmit={search}><label><span><FiMapPin/> Location</span><input value={where} onChange={e=>setWhere(e.target.value)} placeholder="City or neighborhood"/></label><label><span><FiHome/> I'm looking to</span><select value={type} onChange={e=>setType(e.target.value)}><option value="">Explore all properties</option><option value="rent">Rent or stay</option><option value="sale">Buy a home</option></select></label><button className="button primary" type="submit"><FiSearch/> Find properties</button></form></section>
 <motion.section {...reveal} className="shell section"><div className="section-heading"><div><span className="eyebrow">Discover your next place</span><h2>Explore our collection</h2></div><Link to="/search" className="text-link">View all <FiArrowRight/></Link></div><div className="category-links"><Link to="/search?listingType=rent"><FiKey/> Rentals & stays</Link><Link to="/search?listingType=sale"><FiHome/> Homes for sale</Link><Link to="/search?location=Lagos"><FiMapPin/> Lagos</Link><Link to="/search?location=Miami"><FiMapPin/> Miami</Link></div><div className="property-grid">{items.slice(0,6).map(p=><PropertyCard key={p.id} property={p}/>)}</div></motion.section>
 <motion.section {...reveal} className="shell host-cta"><div><span className="eyebrow">For property owners</span><h2>Make room for<br/>new possibilities.</h2><p>Create a listing, showcase your space and manage interest in one place.</p><Link to="/add-property" className="button primary">List your property <FiArrowRight/></Link></div><img src={photos.apartment} alt="Sunlit modern apartment" loading="lazy"/></motion.section></>;
}
