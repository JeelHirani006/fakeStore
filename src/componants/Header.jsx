import React from 'react'
import { FiShoppingCart } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { BsCheckLg } from 'react-icons/bs';
import { useSelector } from 'react-redux';
function Header() {
    const isAuthenticated = useSelector(state => state.auth.isAuthenticated)
    const navigate = useNavigate()
    return (
        <>
            <div className='container-fluid'>
                <div className='row'>
                    <div className='col'>
                        <header className='container py-2  z-5'>
                            <div className='d-flex  justify-content-between  align-items-center'>
                                <div className='logo'>
                                    <Link to="/home" className="text-decoration-none">
                                        <img src='/shopping.png' alt='logo' style={{ height: "50px", width: "50px" }} />
                                    </Link>
                                </div>
                                <div className='searchbar flex-grow-1 mx-5 px-5'>
                                    <input type='text' onKeyDown={(e) => {
                                        if (e.key == "Enter") {
                                            if(e.target.value){
                                                navigate(`/search/${e.target.value}`)
                                            }
                                            e.target.value = ""
                                        }
                                    }} className='w-100 form-control' placeholder='Search Product' />
                                </div>
                                <div className='d-flex gap-0 column-gap-3'>
                                  

                                    {isAuthenticated && <div className='profile'>
                                        <Link to="/profile">
                                            <h4>
                                                {<CgProfile />}
                                            </h4>
                                        </Link>
                                    </div>}

                                    {!isAuthenticated && <div className='profile'>
                                        <Link to="/login" className='btn btn-primary'>
                                            Login
                                        </Link>
                                    </div>}

                                </div>
                            </div>
                        </header>
                    </div>
                </div>
                <div className='row'>
                    <div className='col p-2'>
                        <div>
                            <Outlet />
                        </div>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Header
