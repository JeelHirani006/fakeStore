import React from 'react'
import ReactDom from 'react-dom'
import { Link } from 'react-router-dom'
function Modal({ Modaltitle, Modalbody, show, closeModel,isAuthenticated }) {
    if (!show) return
    return ReactDom.createPortal(
        <>
            <div className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
                style={{ zIndex: 9999, backgroundColor: "rgba(0,0,0,.5)" }} >
                <div style={{"width":400,"height":250}} className={isAuthenticated ?'bg-info-subtle p-3 d-flex flex-column justify-content-center align-items-center':'bg-white p-3 d-flex flex-column justify-content-center align-items-center'}>
                    <div className='fs-2 '>
                        {Modaltitle}
                    </div>
                    <div>
                        {Modalbody}
                    </div>
                    <div className='p-2 d-flex  '>
                        {!isAuthenticated && <Link to="/login" className='btn me-2 btn-outline-primary' >
                            Login
                        </Link> }
                        <button className='btn btn-outline-danger' onClick={closeModel}>
                            close
                        </button>
                    </div>
                </div>
            </div>
        </>,
        document.getElementById("portel")
    )
}

export default Modal
