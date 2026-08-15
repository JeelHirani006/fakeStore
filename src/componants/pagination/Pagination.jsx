import React from 'react'
import paginationArray from '../../utils/paginationArray';
function Pagination({
    total,
    skip,
    limit,
    setPage,
    curentPage
}) {
    let totalpage = Math.ceil(total / limit);

    let pages = paginationArray(totalpage, curentPage)
    function changePage(page) {
        if (page == "...")
            return
        setPage({page})
    }
    return (
        <>
            <div className='d-flex'>
                {
                    pages.map((element, index) => {
                        return <div key={index} onClick={() => changePage(element)} style={{ width: "50px" }} className={`text-center  border border-primary ${element === curentPage ? "bg-danger bg-opacity-50" : "bg-primary bg-opacity-50"}`}>
                            {element}
                        </div>
                    })
                }
            </div>
        </>
    )
}

export default Pagination
