import React, { useState } from 'react'
import Header from '../componants/Header'
import CategoryBar from '../componants/categoryBar/CategoryBar'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import ProductCard from '../componants/ProductCard'
import Pagination from '../componants/pagination/Pagination'
import { Link, useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Home() {
    const [searchParams, setSearchParams] = useSearchParams({ page: 1 })
    const page=Number(searchParams.get("page"));
    const { data, isLoading, error } = useQuery({
        queryKey: ["getProductForHomePage",page],
         queryFn: async () => {
            // ex  limit =20 we want to reach ant 2 place we skip 20 not 40 so limit*page-1
            const skip = (page - 1) * 20
            const res = await fetch(`https://dummyjson.com/products/?limit=20&skip=${skip}&select=title,price,rating,thumbnail,discountPercentage`)
            if (!res.ok) throw new Error("Failed to fetch products");
            return  res.json()
        },
        keepPreviousData: true
    })

    const { data: category, error: categoryErr, isLoading: isCategoryLoading } = useQuery({
        queryKey: ["categoryList"],
        queryFn: async () => {
            const data = await fetch("https://dummyjson.com/products/category-list")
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
        <>
            <div className='container-fluid'>
                <div className='row'>
                    <div className='col'>
                        <CategoryBar isLoading={isCategoryLoading} err={categoryErr} category={category} />
                    </div>
                </div>
                <div className='row'>
                    <div className='col'>
                        <div className='d-flex flex-wrap  p-3 gap-2 '>
                            {
                                data.products.map((product, index) => (
                                    <Link key={product.id} to={`/product/${product.id}`} className='d-flex  flex-fill text-decoration-none justify-content-center aline-items-center'>
                                        <ProductCard  className="m-3" title={product.title} price={product.price} rating={product.rating} thumbnail={product.thumbnail} discountPercentage={product.discountPercentage} />
                                    </Link>
                                ))
                            }
                        </div>
                    </div>
                </div>
                <div className='row'>
                    <div className='col'>
                        <div className='p-3 d-flex justify-content-center align-items-center'>
                            <Pagination curentPage={page} limit={20} skip={(page-1)* 20} setPage={setSearchParams} total={data.total} />
                        </div>
                    </div>
                </div>
               
            </div>
        </>
    )
}

export default Home