import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <nav className="bg-light navbar navbar-expand-lg  p-4">
        <div className="container-fluid">

          <Link to="/">
            <img
              src="/images/logo.jpg"
              className="navbar-brand logo"
              alt="Navbar Logo"
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto ms-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <Link className="nav-link active" to="/">Home</Link>
              </li>

              {/* <li className="nav-item">
                <Link className="nav-link active" to="/about">About Us</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link active" to="/contact">Contact Us</Link>
              </li> */}

              <li className="nav-item">
                <Link className="nav-link active" to="/products">Products</Link>
              </li>

            </ul>

            <div className="d-flex">
              <Link to="/login" className="btn btn-outline-warning">
          Login
          </Link>
            </div>
          </div>

        </div>
      </nav>
    </>
  )
}

export default Navbar
