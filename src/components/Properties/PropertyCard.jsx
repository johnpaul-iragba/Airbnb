import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {FiHeart,FiArrowUpRight} from 'react-icons/fi';
import {formatPrice,pricePeriod,savedService} from '../../services/api';
export function PropertyImage({src,alt,className=''}) {
 const [failed,setFailed]=useState(false);
 return src&&!failed?<img className={className} src={src} alt={alt} loading="lazy" onError={()=>setFailed(true)}/>:<div className={'image-fallback '+className}>Photo unavailable</div>;
}
export default function PropertyCard({property:p,onSave}){
 const [saved,setSaved]=useState(savedService.getAll().includes(p.id));
 const toggle=()=>{const ids=savedService.toggle(p.id);setSaved(ids.includes(p.id));onSave?.();};
 return <article className="property-card"><div className="card-photo"><Link to={'/property/'+p.id}><PropertyImage src={p.images?.[0]} alt={p.title}/></Link><span className="listing-label">{p.listing_type==='sale'?'For sale':p.period==='night'?'Short stay':'For rent'}</span><button aria-label={saved?'Remove from saved':'Save property'} aria-pressed={saved} className={'save-btn '+(saved?'saved':'')} onClick={toggle}><FiHeart/></button></div>
 <div className="card-info"><small>{p.location}</small><Link to={'/property/'+p.id} className="card-title">{p.title}<FiArrowUpRight/></Link><p className="card-spec">{p.bedrooms} beds · {p.bathrooms} baths {p.area_sqft?' · '+p.area_sqft.toLocaleString()+' sqft':''}</p><strong>{formatPrice(p)}<span>{pricePeriod(p)}</span></strong></div></article>;
}
