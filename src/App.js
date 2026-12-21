import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import PropertyDetails from './pages/PropertiesDetails';
import AddProperty from './pages/AddProperty';
import MyProperties from './pages/MyProperties';
import './App.css';
export default function App(){
 return <BrowserRouter><Layout><Routes>
  <Route path="/" element={<Home/>}/><Route path="/search" element={<Search/>}/>
  <Route path="/saved" element={<Search savedOnly/>}/><Route path="/property/:id" element={<PropertyDetails/>}/>
  <Route path="/add-property" element={<AddProperty/>}/><Route path="/edit-property/:id" element={<AddProperty/>}/>
  <Route path="/my-properties" element={<MyProperties/>}/><Route path="*" element={<Home/>}/>
 </Routes></Layout></BrowserRouter>;
}
