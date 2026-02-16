import React, { useEffect, useState } from 'react'; // Added useEffect
import { useParams } from 'react-router-dom';
import axios from 'axios'; // Added axios

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null); // Initialized as null

  const getProductDetail = async () => {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setProduct(response.data); // Actually save the data to state
    } catch (error) {
      console.log("Error fetching product details:", error);
    }
  };

  useEffect(() => {
    getProductDetail();
  }, [id]); // Good practice to include 'id' in the dependency array

  // Loading state to prevent "cannot read property of null" errors
  if (!product) {
    return <div className="container mt-5"><h3>Loading...</h3></div>;
  }

  return (
    <div className="container mt-5">
      <div className="row product">
        <div className="col-md-6">
          <img src={product.image} alt={product.title} className="img-fluid" style={{ maxHeight: '400px' }} />
        </div>
        <div className="col-md-6">
          <h1>{product.title}</h1>
          <p className="badge bg-secondary">{product.category}</p>
          <h3 className="text-primary">${product.price}</h3>
          <p className="mt-4">{product.description}</p>
          <button className="btn btn-success">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;