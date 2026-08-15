import React from "react";
import { BsStarFill } from "react-icons/bs";

function ProductBanner({
  thumbnail ,
  title ,
  rating,
  discountPercentage,
  price ,
  brand ,
  stock,
  description
}) {
  return (
    <div className="row border m-2 border-success-subtle rounded-2">
      <div className="col-3 p-2 text-center">
        <img src={thumbnail} alt="product image"  style={{ width: "250px" }} />
      </div>
      <div className="col bg-primary-subtle p-4 d-flex flex-column gap-2">
        <div className="fs-2">
          {title}
        </div>
        <div className="fs-6">
          {description}
        </div>
        <div className="d-flex gap-3 ">
          <div className="fs-5">
            {rating} <BsStarFill />
          </div>
          <div className="fs-5">
            {discountPercentage}%off
          </div>
        </div>
        <div className="fs-3 ">
          {price} $
        </div>
        <div className="d-flex gap-3">
          <div className="fs-5">
            <span className="fw-semibold">Brand:</span>
            {brand}
          </div>
          <div className="fs-5">
            <span className="fw-semibold">
              Stock:
            </span>
            {stock}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductBanner;