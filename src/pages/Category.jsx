import React from 'react'
import ProductBanner from '../componants/ProductBanner'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import SortPalet from '../componants/sortPalet';

function Category() {
  const { category } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchparamsString = searchParams.toString()
  const { data, isLoading, error } = useQuery({
    queryKey: ["Category", category, searchparamsString], queryFn: async () => {
      const res = await fetch(`https://dummyjson.com/products/category/${category}?${searchparamsString}`)
      return res.json()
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
    <>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col ms-2'>
           <SortPalet  searchParams={searchParams} setSearchParams={setSearchParams}/>
          </div>
        </div>
        <div className='row'>
          <div className='col'>
            {
              data.products.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`} className='text-decoration-none text-black' key={product.id}>
                  <ProductBanner
                    brand={product.brand}
                    discountPercentage={product.discountPercentage}
                    price={product.price}
                    rating={product.rating}
                    stock={product.stock}
                    thumbnail={product.thumbnail}
                    title={product.title}
                    description={product.description}
                  />
                </Link>
              ))
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default Category
