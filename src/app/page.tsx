// home.js
"use client"
import { Box, Button } from '@mui/material';
import { useContext } from 'react';
import { UserContext, PageContext } from '@/contexts/PageProvider';
import Account from '@/components/account/page';
import Course from "@/components/course/page";
import Exercise from "@/components/exercises/page";
import Challenge from "@/components/challenge/page";
import Perfil from "@/components/perfil/page";
import HomeComponent from "@/components/home/page";
import Header from "@/components/header/page";
import Admin from '@/components/admin/page';
import { CustomIcon1, CustomIcon2, CustomIcon3, CustomIcon4, CustomIcon5, CustomIcon6 } from '@/components/icons/page';

const Home = () => {
    const { page, updatePage } = useContext(PageContext)
    const { user } = useContext(UserContext)

    if (!user || !user._id) return <Account />

    return (
        <Box>
            <Header />
            <Box component='main' sx={{ marginY: 8 }}>
                {page === 0 && <Course />}
                {page === 1 && <Exercise />}
                {page === 2 && <HomeComponent />}
                {page === 3 && <Challenge />}
                {page === 4 && <Perfil />}
                {page === 99 && <Admin />}
                {page !== 0 && !page && <HomeComponent />}
            </Box>

            {/* Menu */}
            <Box
                component='nav'
                sx={{
                    width: '100vw', height: 'auto', position: 'fixed', bottom: 0,
                    display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', justifyContent: 'stretch', alignItems: 'center', bgcolor: 'white', padding: '0.1em', zIndex: '999'
                }}
            >
                <Button fullWidth onClick={() => updatePage(0)}>
                    <CustomIcon1 fontSize="large" />
                </Button>
                <Button fullWidth onClick={() => updatePage(1)}>
                    <CustomIcon2 fontSize="large" />
                </Button>
                <Button fullWidth onClick={() => updatePage(2)}>
                    <CustomIcon3 fontSize="large" />
                </Button>
                <Button fullWidth onClick={() => updatePage(3)}>
                    <CustomIcon4 fontSize="large" />
                </Button>
                <Button fullWidth onClick={() => updatePage(4)}>
                    <CustomIcon5 fontSize="large" />
                </Button>
                <Button fullWidth onClick={() => updatePage(99)}>
                    <CustomIcon6 fontSize="large" />
                </Button>
            </Box>
        </Box>
    )
}

export default Home