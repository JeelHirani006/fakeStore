import React, { useRef } from 'react'
import CategoryIcon from './CategoryIcon'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
function CategoryBar({ category = [], isLoading, err }) {
    const ref = useRef(null)
    if (isLoading) {
        return <>
            <div className='fs-1'>
                Loding.....
            </div>
        </>
    }
    if (err) {
        return <div className="bg-danger bg-opacity-75  d-flex flex-column justify-content-center align-items-center" style={{ width: "100vw", height: "100vh" }}>
            <h1>404</h1>
            <h2>Page Not Found</h2>
        </div>
    }
    return (

        <>
            <div className='container-fluid '>
                <div className='d-flex'>
                    <div>
                        <h1>
                            <FaChevronLeft color='#6b6464' onClick={() => {
                                ref.current.scrollLeft -= 1200
                            }} />
                        </h1>
                    </div>
                    <div ref={ref} className='d-flex   nowrap overflow-hidden justify-content-between aline-item-center '>
                        {
                            category.map((categoryName) => (
                                <Link key={categoryName} className='text-decoration-none text-black' to={`/category/${categoryName}`}>
                                    <CategoryIcon  CategoryName={categoryName} />
                                </Link>
                            ))
                        }
                    </div>
                    <div>
                        <h1>
                            <FaChevronRight color='#6b6464'
                                onClick={() => {
                                    ref.current.scrollLeft += 1200
                                }} />

                        </h1>
                    </div>

                </div>
            </div>
        </>
    )
}

export default CategoryBar
