import React,{useState} from 'react';
import {FiMessageCircle,FiX} from 'react-icons/fi';
import {Link} from 'react-router-dom';
export default function Chatbot(){
 const [open,setOpen]=useState(false);
 return <aside className="chatbot">{open&&<div className="chat-panel"><h3>How can we help?</h3><p>Explore the demo using these quick links.</p><Link to="/search" onClick={()=>setOpen(false)}>Find a property →</Link><Link to="/add-property" onClick={()=>setOpen(false)}>List a property →</Link><Link to="/my-properties" onClick={()=>setOpen(false)}>Manage local listings →</Link><small>Live agent chat is not connected.</small></div>}<button className="chat-toggle" aria-label={open?'Close help':'Open help'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<FiX/>:<FiMessageCircle/>}</button></aside>;
}
