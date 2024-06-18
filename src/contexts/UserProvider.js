'use client'
import React, { createContext, useCallback, useEffect, useState } from "react";
import Services from "../services/Service";
import axiosInstance from "../../axios";
import { useCookie } from 'next-cookies';

export const UserContext = createContext({
    user: [],
    loginUser: (user, token) => { },
    getUser: () => { },
    logoutUser: () => { },
})

const UserContextProvider = ({ children }) => {
    const services = Services
    const [user, setUser] = useState({})
    // const tk = useCookie('token');

    // console.log(tk)
    
    useEffect(() => {
        if (!user?._id)
            getUser()
    }, [user])


    const getUser = useCallback(async () => {
        try {
            const token = services.getCookie('airbridgeuser')
            console.log(token)
            if (!token)
                return
            const response = await axiosInstance.get('/auth')
            const data = response.data
            if (!data?._id)
                logoutUser()
            setUser(data)
        } catch (error) {
            console.log(error)
            logoutUser()
        }
    }, [])

    const loginUser = useCallback((user, token) => {
        const token1 = services.getCookie('airbridgeuser')
        console.log(token1)
        setUser(user)
    }, [])

    const logoutUser = useCallback(async () => {
        services.deleteCookie('airbridgeuser')
        setUser({})
    }, [])

    const value = {
        user: user,
        getUser: getUser,
        loginUser: loginUser,
        logoutUser: logoutUser
    }
    return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export default UserContextProvider;