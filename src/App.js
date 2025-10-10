import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout'
import Home from './pages/Home';
import Search from './pages/Search';
import PropertyDetails from './pages/PropertiesDetails';
import AddProperty from './pages/AddProperty';
import MyProperties from './pages/MyProperties';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/add-property" element={<AddProperty />} />
          <Route path="/my-properties" element={<MyProperties />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;