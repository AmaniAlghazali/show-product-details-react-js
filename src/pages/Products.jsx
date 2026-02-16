import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);

  const getAllProducts = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products");
      console.log(response);
      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <div className="container">
      <div className="row products g-5">
        {products.map((product) => (
          <div className="col-lg-4 col-sm-6 col-12" key={product.id}>
            <Link to={`/product/${product.id}`} className="links">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="img-fluid"
              />
              <h2 className="mt-3 mb-3">{product.title}</h2>
              <p>
                Price : <strong>${product.price}</strong>
              </p>
              <p>
                Category : <strong>{product.category}</strong>
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Products;
