"use client"
// contexts/AppProvider.js
import React, { createContext, useState, useCallback } from 'react';

// Create UserContext
export const UserContext = createContext({
    user: {},
    loginUser: (userData, token) => { },
});

// Create PageContext
export const PageContext = createContext({
    page: 2,
    updatePage: (number) => { },
    goHome: () => { },
});

// Combined Provider
const AppProvider = ({ children }) => {
    // User state
    const [user, setUser] = useState({});

    const loginUser = (userData, token) => {
        setUser(userData);
        localStorage.setItem('token', token); // Store token securely
    };

    // Page state
    const [page, setPage] = useState(2);

    const updatePage = useCallback((number) => {
        setPage(number);
    }, []);

    const goHome = useCallback(() => {
        setPage(2);
    }, []);

    // Combined value
    const value = {
        userState: { user, loginUser },
        pageState: { page, updatePage, goHome },
    };

    return (
        <UserContext.Provider value={value.userState}>
            <PageContext.Provider value={value.pageState}>
                {children}
            </PageContext.Provider>
        </UserContext.Provider>
    );
};

export default AppProvider;
