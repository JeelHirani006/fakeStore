import React from 'react'
import { FaSortAlphaDown, FaSortAlphaDownAlt, FaSortNumericDown, FaSortNumericDownAlt } from 'react-icons/fa';
import { FcClearFilters } from 'react-icons/fc';
function SortPalet({searchParams,setSearchParams,className=""}) {
    console.log(searchParams)
    return (
        <>
            <div className={`${className} d-flex justify-content-start align-items-center gap-3`}>
                <button type="button" onClick={() => setSearchParams({ "order": "asc", "sortBy": "price" })} className="btn btn-outline-info">
                    <span className='pe-1 text-dark'>
                        Short By Price
                    </span>
                    <FaSortNumericDown color='black' />
                </button>


                <button onClick={() => setSearchParams({ "order": "desc", "sortBy": "price" })} type="button" className="btn btn-outline-info text-center">
                    <span className='pe-1 text-dark'>
                        ShortByPrice
                    </span>
                    <FaSortNumericDownAlt color='black' />
                </button>

                <button type="button" onClick={() => setSearchParams({ "order": "asc", "sortBy": "title" })} className="btn btn-outline-info">
                    <span className='pe-1 text-dark'>
                        Short By Title
                    </span>
                    <FaSortAlphaDown color='black' />
                </button>

                <button type="button" onClick={() => setSearchParams({ "order": "desc", "sortBy": "title" })} className="btn btn-outline-info">
                    <span className='pe-1 text-dark'>
                        Short By Title
                    </span>
                    <FaSortAlphaDownAlt color='black' />
                </button>


                <button type="button" onClick={() => {
                    searchParams.delete("order")
                    searchParams.delete("sortBy")
                    setSearchParams(searchParams)
                }
                } className="btn btn-outline-info">
                    <span className='pe-1 text-dark'>
                        Clear
                    </span>
                    <FcClearFilters color='black' />
                </button>

            </div>
        </>
    )
}

export default SortPalet
