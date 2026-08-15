import React, { useState } from 'react'
import { IoCartOutline } from "react-icons/io5";
import { BsStarFill } from "react-icons/bs";
import ContantCard from '../componants/contantCard/ContantCard';
import ReviewCard from '../componants/ReviewCard';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Modal from '../componants/Modal';
function ProductById() {
  const [showModal, setShowModal] = useState(false)
  const { id } = useParams()
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated)
  const { data, isLoading, error } = useQuery({
    queryKey: ["productbyid"], queryFn: async () => {
      const data = await fetch(`https://dummyjson.com/products/${id}`)
      return await data.json()
    }
  })

  if (isLoading) {
    return <div className='d-flex justify-content-center align-items-center' style={{ height: "100vh", width: "100vw" }}>
      <div className="spinner-border text-secondary " role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  }

  if (error) {
    return <div className="bg-danger bg-opacity-75  d-flex flex-column justify-content-center align-items-center" style={{ width: "100vw", height: "100vh" }}>
      <h1>404</h1>
      <h2>Page Not Found</h2>
    </div>
  }

  return (
    <div className='container'>
      <div className='row'>

        <div className='col-4'>
          <div className="card p-2 sticky-top" >
            <img src={data.thumbnail} className="card-img-top" alt="product-image" />
            <div className="card-body">
              <div className='fs-3 mb-3'>
                {data.title}
              </div>
              <div className='d-flex justify-content-start gap-5 mb-3'>
                <button className='btn btn-primary w-100' onClick={() => {
                  setShowModal(true)
                }}>Buy Now</button>
              </div>
              {!isAuthenticated &&
                <  Modal isAuthenticated={isAuthenticated} Modaltitle="Login" Modalbody="need login for buy product" show={showModal} closeModel={() => setShowModal(false)}/>
              }
              {isAuthenticated &&
                <  Modal isAuthenticated={isAuthenticated} Modaltitle="Product is Perchesed " Modalbody="You will get Product to Your Mention Address !!" show={showModal} closeModel={() => setShowModal(false)}/>
              }

            <div className='d-flex gap-4 '>
              <h4 >{data.discountPercentage}% off</h4>
              <h4 className="d-flex aline-item-center">
                Rating {data.rating}
                {<BsStarFill />}
              </h4>
            </div>
            <div className='d-flex align-items-center'>
              <h2 className='m-2'>{data.price}$</h2>
              <div className='fs-5 text-success'>{data.availabilityStatus}</div>
            </div>
          </div>
        </div>
      </div>


      <div className='col'>
        <ContantCard className='bg-dark-subtle' title='About Product' contant={{
          description: data.description,
          category: data.category,
          brand: data.brand,
          weight: data.weight
        }} />

        <ContantCard className='bg-dark-subtle' contant={{
          warrantyInformation: data.warrantyInformation,
          shippingInformation: data.shippingInformation,
          availabilityStatus: data.availabilityStatus,
          returnPolicy: data.returnPolicy
        }} />

        <ContantCard className='bg-dark-subtle' title='Dimensions' contant={{
          width: data.dimensions.width,
          height: data.dimensions.height,
          depth: data.dimensions.depth
        }} />

        <div className='p-3 ' >
          <div className='fs-1'>Images</div>
          <div className='text-center border border-2 rounded-2 p-4 border-info border-opacity-75'>
            {
              data.images.map((imgUrl) => (<img key={imgUrl} src={imgUrl} style={{ height: "500px" }} className='img-thumbnail m-3  ' alt='productimg' />))
            }
          </div>
        </div>


        <ReviewCard rating={data.reviews} />

      </div>
    </div >
    </div >
  )
}

export default ProductById
