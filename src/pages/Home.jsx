import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const Home = () => {
  const [products, setProducts] = useState([]);
  const getAllProducts = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
    //   console.log(response.data);
      setProducts(response.data)
    } catch (error) {
        console.log(error);
    }

  }
  useEffect(()=>{
    getAllProducts()
  },[])
//   console.log(products);
  return (
    <>
      <div id="carouselExample" class="carousel slide">
        <div class="carousel-inner carousel-items">
          <div class="carousel-item active">
            <img src="/images/1.jpg" class="d-block w-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src="/images/2.jpg" class="d-block w-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src="/images/3.jpg" class="d-block w-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src="/images/4.jpg" class="d-block w-100" alt="..." />
          </div>
        </div>
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
   {/* Product Display Section */}
      <div className="container mt-5 ">
        <h2 className="text-center mb-4">Our Products</h2>
        <div className="row">
          {
          products.map((item) => (
            <div className="col-md-3 mb-3" key={item.id}>
              <div className="card h-100">
                <Link to={`/products/${item.id}`} className="links">
                <img src={item.image} className="card-img-top p-3" alt={item.title} style={{ height: "200px", objectFit: "contain" }} />
                <div className="card-body">
                  <h6 className="card-title text-truncate">{item.title}</h6>
                  <p className="card-text fw-bold">${item.price}</p>
                  <button className="btn btn-primary btn-sm">Add to Cart</button>
                </div>
               </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
