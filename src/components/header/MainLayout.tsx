// layouts/MainLayout.tsx
import React from 'react';
import { useRouter } from 'next/router';
import Header from './page';
import { Box } from '@mui/material';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const router = useRouter()
    const showHeader = router.pathname !== '/exercise' && router.pathname !== '/challenge'

    return (
        <Box>
            {showHeader && <Header />}
            <main>{children}</main>
        </Box>
    )
}

export default MainLayout