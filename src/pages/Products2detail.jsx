import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Products2detail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const getProductDetail = async () => {
    try {
      const response = await axios.get(`https://dummyjson.com/products/${id}`)
      setProduct(response.data)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getProductDetail()
  }, [id])
  console.log(product);
  if (!product) {
    return <p className='text-center mt-5'>Loading...</p>
  }
//product.images is an array, like ["img1.jpg", "img2.jpg"].
//JS automatically does product.images.toString() →
// "https://example.com/img1.jpg,https://example.com/img2.jpg"
  return (
    <div className='container'>
      <div className='row product align-items-center'>
        <div className='left-child col-sm-6 col-12'>
          <img src={product.images[0]} alt={product.title} className='img-fluid'/>
        </div>
        <div className='right-child col-sm-6 col-12'>
          <h2 className='mt-3 mb-3'>{product.title}</h2>
          <p>Price : <strong>${product.price}</strong></p>
          <p>Category : <strong>{product.category}</strong></p>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  )
}

export default Products2detail
