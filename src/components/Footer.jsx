import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-light text-dark py-5 mt-auto">
      <div className="container">
        <div className="row">
          {/* Brand/About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="text-warning fw-bold">MyBrand</h5>
            <p className="text-muted">
              Building the future of web applications with speed, 
              security, and a touch of style.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/login" className="text-muted text-decoration-none">Login</Link>
              </li>
              <li className="mb-2">
                <Link to="/signup" className="text-muted text-decoration-none">Sign Up</Link>
              </li>
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">Terms of Service</a>
              </li>
            </ul>
          </div>

          {/* Newsletter/Contact */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3">Stay Updated</h5>
            <div className="input-group">
              <input 
                type="email" 
                className="form-control" 
                placeholder="Email address" 
              />
              <button className="btn btn-outline-warning" type="button">
                Join
              </button>
            </div>
          </div>
        </div>

        <hr className="border-secondary mt-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between py-2">
          <p>© 2026 MyBrand, Inc. All rights reserved.</p>
          <ul className="list-unstyled d-flex">
            <li className="ms-3">
              <a href="#" className="text-light fs-5"><i className="bi bi-twitter"></i></a>
            </li>
            <li className="ms-3">
              <a href="#" className="text-light fs-5"><i className="bi bi-facebook"></i></a>
            </li>
            <li className="ms-3">
              <a href="#" className="text-light fs-5"><i className="bi bi-github"></i></a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;