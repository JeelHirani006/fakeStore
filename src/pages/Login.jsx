import React, { useReducer } from 'react'
import Input from '../componants/Input'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useDispatch, useSelector } from 'react-redux'
import { login } from "../redux/slices/auth.slice"
import { Link, useNavigate } from 'react-router-dom'

function Login() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm()

    const dispatch = useDispatch()

    const loginMutation = useMutation({
        mutationFn: async (data) => {
            const res = await fetch("https://dummyjson.com/user/login", {
                method: "POST",
                body: JSON.stringify(data),
                credentials: "include",
                headers: { 'Content-Type': 'application/json' }
            })
            const jsonRes = await res.json()

            if (!res.ok) {
                throw new Error(jsonRes.message || "authantication Fail");
            }
            return jsonRes
        }, onSuccess: (data) => {
            dispatch(login({ user: data, isAuthenticated: true, token: data.token }))
            navigate("/home")
        }
    })


    const onSubmit = (data) => {
        loginMutation.mutate(data)
    }


    return (
        <div className='container'>
            <div className='d-flex  flex-column justify-content-center align-items-center' style={{ width: "90vw", height: "90vh" }}>
                <h3>Login</h3>
                <div className='p-3 bg-info bg-opacity-10 border border-info' style={{ width: "35%" }}>
                    <div >
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Input label='username' inputType='text' fieldName='username' register={register} required="true" />
                            <Input label='password' inputType='password' fieldName='password' register={register} required="true" />
                            <input type='submit' className=' mt-2 btn btn-primary w-100' />
                        </form>

                        {Object.keys(errors).length > 0 && <span className='text-danger'>all field is require</span>}
                        {loginMutation.isError && <span className='fs-5 text-danger'>{loginMutation.error.message}</span>}
                   
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
