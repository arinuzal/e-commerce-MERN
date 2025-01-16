import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Promo from './components/Promo/Promo';
import CartPage from './components/CartPage';
import Checkout from './components/Checkout';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import AboutPage from './components/AboutPage';
import HomePage from './components/HomePage';
import AboutUs from './components/AboutUs/AboutUs';
import Company from './components/Company/Company';
import JoinUs from './components/JoinUs/JoinUs';
import Contact from './components/Contact/Contact';
import ProductByIdPage from './components/ProductByIdPage/ProductByIdPage';
import AllProducts from './components/AllProducts/AllProducts';
import CategoryProduct from './components/CategoryProduct/CategoryProduct';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/product/:id" element={<ProductByIdPage/>} />
        <Route path="/category/:category" element={<CategoryProduct/>} />
        <Route path="/promo" element={<Promo />} />
        <Route path="/products" element={<AllProducts />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path='/about/our-story' element={<AboutUs/>} />
        <Route path='/about/company' element={<Company/>} />
        <Route path='/about/join-us' element={<JoinUs/>} />
        <Route path='/about/contact-us' element={<Contact/>} />
      </Routes>
    </Router>
  );
}

export default App;