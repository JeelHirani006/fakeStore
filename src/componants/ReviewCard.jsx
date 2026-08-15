import React from 'react'
import { BsStarFill } from "react-icons/bs";
function ReviewCard({ rating =[]}) {
    return (
        <div className={`p-3`}>
            <div className='fs-1'>Review</div>
            <div className='border border-2 rounded-2 p-4 border-info border-opacity-75'>
                <div className='d-flex justify-content-start align-items-center'></div>
                <div className='d-flex flex-column gap-4 '>
                    {
                        rating.map((review, index) => (
                            <div key={index} className='border border-success p-3 bg-primary-subtle '>
                                <div className='fs-3'>
                                    Rating {review.rating} {<BsStarFill />}
                                </div>
                                <div className='fs-4'>
                                    Comment: {review.comment}
                                </div>
                                <div className='fs-4'>
                                    Name: {review.reviewerName}
                                </div>
                                <div className='fs-4'>
                                    Email: {review.reviewerEmail}
                                </div>
                                <div className='fs-4'>
                                    Date: {new Date(review.date).toLocaleString() }
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default ReviewCard
