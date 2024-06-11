'use client'
import { createContext, useCallback, useState } from "react";
import Services from "../services/Service";
import axiosInstance from "../../axios";

export const UserContext = createContext({
    user: [],
    loginUser: (user, token) => { },
    updataUser: () => { },
    logoutUser: () => { },
})

const UserContextProvider = ({ children }) => {
    const services = Services
    const [user, setUser] = useState({})

    const updataUser = useCallback(() => {
        getUser()
    }, [user])

    const getUser = useCallback(async () => {
        console.log('getUser()')
        try {
            const token = services.getCookie('airbridgeuser')
            if (!token)
                return
            const response = await axiosInstance.get('/auth')
            const data = response.data
            if (!data?._id)
                logoutUser()
            setUser(data)
        } catch (error) {
            logoutUser()
        }
    }, [])

    const loginUser = useCallback((user, token) => {
        services.setCookie('airbridgeuser', token, 7)
        setUser(user)
    }, [])

    const logoutUser = useCallback(async () => {
        services.deleteCookie('airbridgeuser')
        setUser({})
    }, [])

    const value = {
        user: user,
        updataUser: updataUser,
        loginUser: loginUser,
        logoutUser: logoutUser
    }
    return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export default UserContextProvider;