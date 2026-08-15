import React, { useReducer } from 'react'
import { IoMdArrowBack } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux'
import { logout } from "../redux/slices/auth.slice"
import { useNavigate } from 'react-router-dom'
import ProtectedRoutes from '../componants/ProtectedRotes';
import { useQuery } from '@tanstack/react-query';
import ProfileInfoLabel from '../componants/ProfileInfoLabel';

function Profile() {
    const navigate = useNavigate()
    const currentuser = useSelector(state => state.auth.user)
    const dispatch = useDispatch();

    const { data, error, isLoading } = useQuery({
        queryKey: ["profile"], queryFn: async () => {
            const res = await fetch(`https://dummyjson.com/users/${currentuser?.id}`)
            const jsonres = res.json()
            if (!res.ok) {
                throw new Error(jsonres.message)
            }
            return jsonres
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
        <ProtectedRoutes>
            <div className='container d-flex flex-column justify-content-center align-items-center gap-3'>
                <img src={data?.image} alt='profile Image' className='rounded mx-auto d-block border border-primary' />
                <div className='bg-primary-subtle p-3 border border-primary rounded'>
                    <ProfileInfoLabel title="Username" value={data?.username} />
                    <ProfileInfoLabel title="Firstname" value={data?.firstName} />
                    <ProfileInfoLabel title="lastName" value={data?.lastName} />
                    <ProfileInfoLabel title="maidenName" value={data?.maidenName} />
                    <ProfileInfoLabel title="email" value={data?.email} />
                    <ProfileInfoLabel title="gender" value={data?.gender} />
                    <ProfileInfoLabel title="age" value={data?.age} />
                    <ProfileInfoLabel title="phone" value={data?.phone} />
                    <ProfileInfoLabel title="birthDate" value={data?.birthDate} />
                    <ProfileInfoLabel title="address" value={data?.address?.address} />
                    <ProfileInfoLabel title="city" value={data?.address?.city} />
                    <ProfileInfoLabel title="state" value={data?.address?.state} />
                    <ProfileInfoLabel title="stateCode" value={data?.address?.stateCode} />
                    <ProfileInfoLabel title="postalCode" value={data?.address?.postalCode} />
                </div>
                <div>
                    <button className='btn btn-danger me-3' onClick={() => navigate("/home")}>
                        {<IoMdArrowBack />} Back
                    </button>
                    <button className='btn btn-primary' onClick={() => {
                        dispatch(logout())
                        navigate("/home")
                    }}>LogOut</button>
                </div>
            </div>
        </ProtectedRoutes>
    )
}

export default Profile
