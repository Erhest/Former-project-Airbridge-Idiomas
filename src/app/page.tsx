"use client"
// import styles from "./page.module.css";
import { Box, Button, Typography } from '@mui/material';
import { useContext, useEffect, useState } from "react";

import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

import { CustomIcon1, CustomIcon2, CustomIcon3, CustomIcon4, CustomIcon5, CustomIcon6 } from '@/components/icons/page';
import Course from "@/components/course/page";
import Exercise from "@/components/exercises/page";
import Challenge from "@/components/challenge/page";
import Perfil from "@/components/perfil/page";
import HomeComponent from "@/components/home/page";
import Header from "@/components/header/page";
import Account from '@/components/account/page'
import Admin from '@/components/admin/page';
import { UserContext } from '@/contexts/UserProvider';

const indexMenu = ['course', 'exercise', 'home', 'challenge', 'perfil']

interface PageProps {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | any | undefined };
}

export default function Home({ params, searchParams }: PageProps) {
  const { menu } = searchParams
  const { user, logoutUser, getUser } = useContext(UserContext)
  const [contador, setContador] = useState(true)
  const [page, setPage] = useState(indexMenu[menu] ? menu : 2)
  const [currentPage, setCurrentPage] = useState(0);

  const handleUpdatePage = (number: any) => {
    setContador(!contador)
    setPage(number)
  }

  if (!user._id)
    return < Account />

  return (
    <Box >
      <Header />
      <Box
        component='main'
        sx={{
          marginY: 8
        }}
      >
        {
          page == 0 &&
          <Course />
        }
        {
          page == 1 &&
          <Exercise />
        }
        {
          page == 2 &&
          < HomeComponent />
        }
        {
          page == 3 &&
          <Challenge />
        }
        {
          page == 4 &&
          < Perfil />
        }
        {
          page == 99 &&
          < Admin />
        }
        {
          !page && page !== 0 &&
          <HomeComponent />
        }
      </Box>
      {
        user?.psw === 999 &&
        < Button
          component="label"
          variant="contained"
          startIcon={<AdminPanelSettingsIcon />}
          onClick={() => setPage(99)}
        >
          Painel de Controle
        </Button>
      }
      {
        user?.teacher &&
        < Button
          component="label"
          variant="contained"
          startIcon={<AdminPanelSettingsIcon />}  
          onClick={() => setPage(99)}
        >
          Teacher
        </Button>
      }
      <Button onClick={() => logoutUser()}>LogOut</Button>
      {/* Menu */}
      <Box
      component='nav'
      sx={{
        width: '100vw', height: 'auto', position: 'fixed', bottom: 0,
        display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', justifyContent: 'stretch', alignItems: 'center', bgcolor: 'white', padding: '0.1em', zIndex: '999'
      }}
    >
      <Button
        fullWidth
        onClick={() => handleUpdatePage(0)}
      >
        <CustomIcon1 fontSize="large" />
      </Button>
      <Button
        fullWidth
        onClick={() => handleUpdatePage(1)}
      >
        <CustomIcon2 fontSize="large" />
      </Button>
      <Button
        fullWidth
        onClick={() => handleUpdatePage(2)}
      >
        <CustomIcon3 fontSize="large" />
      </Button>
      <Button
        fullWidth
        onClick={() => handleUpdatePage(3)}
      >
        <CustomIcon4 fontSize="large" /> {/* Substitua pelo ícone correto */}
      </Button>
      <Button
        fullWidth
        onClick={() => handleUpdatePage(4)}
      >
        <CustomIcon5 fontSize="large" /> {/* Substitua pelo ícone correto */}
      </Button>
    </Box>
    </Box>

  )
}
