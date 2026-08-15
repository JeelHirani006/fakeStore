import React from 'react'
import { BsStarFill } from "react-icons/bs";
import "../css/Home.css"
import { Link } from 'react-router-dom';
function ProductCard({
    thumbnail,
    price,
    discountPercentage,
    rating,
    title,
    className = ""
}) {
    return (
        <>
            <div className={`product-card card border border-1 border-secondary ${className}`} style={{ width: "18rem" }} style:hover={{ transform: "scaleY(1.5)" }}>
                    <img src={thumbnail} className=" img-thumbnail  border-4 border-success border-opacity-25 rounded-bottom-0 rounded-top-2 " alt="product" />
                    <div className="card-body bg-info-subtle rounded-bottom-2 ">
                        <h2 className="card-title">{title}</h2>
                        <div className='d-flex gap-4 '>
                            <h6 >{discountPercentage}% off</h6>
                            <h6 className="d-flex aline-item-center">
                                Rating {rating}
                                {<BsStarFill />}
                            </h6>
                        </div>
                        <h4 >{price}$</h4>
                    </div>
            </div>
        </>
    )
}

export default ProductCard
