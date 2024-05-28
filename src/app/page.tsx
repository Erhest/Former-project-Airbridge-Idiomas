"use client"
import Login from "@/components/login/page";
// import styles from "./page.module.css";
import { Box, Button, Typography } from '@mui/material';
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';

import Course from "@/components/course/page";
import Exercise from "@/components/exercises/page";
import Challenge from "@/components/challenge/page";
import Perfil from "@/components/perfil/page";
import HomeComponent from "@/components/home/page";

const indexMenu = ['course', 'exercise', 'home', 'challenge', 'perfil']

interface PageProps {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | any | undefined  };
}

export default function Home({ params, searchParams }: PageProps) {
  const router = useRouter()
  const { menu } = searchParams
  const [user, setUser] = useState(true)
  const [page, setPage] = useState(menu ||  2)
  
  if(page != -1)
    router.replace('/');
  else
    setPage(0)

  if (!user)
    return <Login />

  return (
    <Box
    >
      <h1>Chamar o HEADER AQUI, não precisa de logica de exibir, apenas o header</h1>
      <Box>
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
      </Box>
      {/* Menu */}
      <Box
        component='nav'
        sx={{
          width: '100vw', height: 'auto', position: 'fixed', bottom: 0,
          display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', justifyContent: 'space-evenly', alignItems: 'center',
          bgcolor: 'white',
          padding: 1, zIndex: '999'
        }}
      >
        <Box>
          <Button
            onClick={() => setPage(0)}
          >
            <SchoolRoundedIcon fontSize="large" />
          </Button>
        </Box>
        <Box>
          <Button
            onClick={() => setPage(1)}
          >
            <FitnessCenterRoundedIcon fontSize="large" />
          </Button>
        </Box>
        <Box>
          <Button
            onClick={() => setPage(2)}
          >
            <HomeRoundedIcon fontSize="large" />
          </Button>
        </Box>
        <Box>
          <Button
            onClick={() => setPage(3)}
          >
            <EmojiEventsRoundedIcon fontSize="large" />
          </Button>
        </Box>
        <Box>
          <Button
            onClick={() => setPage(4)}
          >
            <PersonRoundedIcon fontSize="large" />
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
