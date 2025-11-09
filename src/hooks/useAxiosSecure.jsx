import axios from 'axios';
import React, { useEffect } from 'react'
import useAuth from './useAuth';
import { useNavigate } from 'react-router';

const instance = axios.create({
    baseURL: 'http://localhost:3000/'
});

const useAxiosSecure = () => {
    const { user, signOutUser } = useAuth()
    const navigate = useNavigate()
    useEffect(() => {

        // Request Interceptor
        const requestInterceptor = instance.interceptors.request.use(config => {
            const token = user.accessToken;
            if(token){
                config.headers.authorization = `Bearer ${token}`
            }
            return config;
        })

        // Response Interceptor
        // যদি কোন user তার email ছাড়া অন্য কোন email এর তথ্য দেখতে চাইবে তখন তাকে logout করে দিয়ে login /register page এ নিয়ে যাবে 
        const responseInterceptor = instance.interceptors.response.use(res => {
            return res;
        },
            err => {
                const status = err.status;
                if (status === 401 || status === 403) {
                    signOutUser()
                        .then(() => {
                            navigate('/register')
                        })
                }

            })
        return () => {
            instance.interceptors.request.eject(requestInterceptor)
            instance.interceptors.response.eject(responseInterceptor)
        }
    }, [user,signOutUser,navigate])

    return instance;
}

export default useAxiosSecure

