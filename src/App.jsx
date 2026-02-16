import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import "./App.css"
import ProductDetail from './pages/ProductDetail'
import Products from './pages/Products'
import Products2detail from './pages/Products2detail'
import Login from './pages/Login'
import Signup from './pages/Sign-up'
import Footer from './components/Footer'

const App = () => {
  return (
    // Flexbox wrapper to keep footer at the bottom
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      {/* The main area grows to fill space, pushing footer down */}
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<Products2detail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* Removed the /footer route because we want it on every page */}
        </Routes>
      </div>

      <Footer />
    </div>
  )
}

export default App