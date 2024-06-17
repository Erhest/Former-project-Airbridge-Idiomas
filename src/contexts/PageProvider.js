'use client'
import { createContext, useCallback, useState } from "react";

export const PageContext = createContext({
    page: 2,
    updatePage: (number) => { },
    goHome: () => { },
})

const PageContextProvider = ({ children }) => {
    const [page, setPage] = useState(2)

    const updatePage = useCallback((number) => {
        setPage(number)
    }, [])

    const goHome = useCallback(() => {
        setPage(2)
    }, [])

    const value = {
        page: page,
        updatePage: updatePage,
        goHome: goHome,
    }

    return <PageContext.Provider value={value}>{children}</PageContext.Provider>
}

export default PageContextProvider;