import React,{useState,useEffect} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {FiMenu,FiX,FiHeart,FiArrowUpRight} from 'react-icons/fi';
import Chatbot from './Chatbot';
export default function Layout({children}){
 const [open,setOpen]=useState(false); const {pathname}=useLocation();
 useEffect(()=>{setOpen(false);window.scrollTo(0,0);},[pathname]);
 return <><header className="site-header"><div className="shell nav">
 <Link to="/" className="brand"><span className="brand-mark">eh.</span>EstateHub</Link>
 <button className="mobile-toggle icon-btn" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<FiX/>:<FiMenu/>}</button>
 <nav className={open?'nav-links open':'nav-links'} aria-label="Main navigation">
 <NavLink to="/" end>Home</NavLink><NavLink to="/search">Explore</NavLink><NavLink to="/saved"><FiHeart/> Saved</NavLink><NavLink to="/my-properties">My listings</NavLink><Link className="button primary" to="/add-property">List a property <FiArrowUpRight/></Link>
 </nav></div></header><main>{children}</main>
 <footer><div className="shell footer-grid"><div><Link to="/" className="brand"><span className="brand-mark">eh.</span>EstateHub</Link><p>Discover a place that feels like yours.</p></div><div><h3>Explore</h3><Link to="/search?listingType=rent">Rent a home</Link><Link to="/search?listingType=sale">Buy a property</Link><Link to="/saved">Saved properties</Link></div><div><h3>For property owners</h3><Link to="/add-property">Create a listing</Link><Link to="/my-properties">Manage listings</Link></div></div><div className="shell footer-bottom">© {new Date().getFullYear()} EstateHub <span>Demonstration marketplace</span></div></footer><Chatbot/></>;
}
