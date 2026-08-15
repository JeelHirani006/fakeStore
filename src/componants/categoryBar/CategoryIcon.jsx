import React from 'react'

function CategoryIcon({ CategoryName }) {
    return (
        <>
            <div  className='text-center bg-info border border-2   text-nowrap   rounded fs-5 p-2'>
                {CategoryName}
            </div>
        </>
    )
}

export default CategoryIcon
