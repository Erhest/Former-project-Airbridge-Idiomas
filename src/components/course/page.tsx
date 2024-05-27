import React, { useEffect, useState } from "react";
import { Avatar, Box, Button, Grid, Typography } from "@mui/material";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Videos from "./videos";
import Classroom from "./classroom";
import Header from "../header/page";

interface CourseProps {
    // Defina os tipos corretos para as props, se necessário
}

const Course: React.FC<CourseProps> = (props) => {
    const [level, setLevel] = useState<number | null>(null)
    const [lastLevel, setLastLevel] = useState<number | null>(null)

    useEffect(() => {
        httpRequest()
    }, [])

    const handleGoBack = () => {
        setLevel(null)
    }

    const handleClick = (level: number) => {
        setLevel(level)
    }

    // Função para a solicitação HTTP
    const httpRequest = async () => {
        // Implementação da solicitação HTTP
        // Exemplo de fetch simulando uma API que retorna o último nível acessado
        try {
            const response = await fetch('/api/last-level')
            const data = await response.json()
            setLastLevel(data.lastLevel)
        } catch (error) {
            console.error("Failed to fetch last level:", error)
        }
    }

    if (level !== null) {
        return <Classroom classRoom={level} goBack={handleGoBack} />
    }

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: '1280px',
                margin: 'auto',
                paddingBottom: '100px',
                paddingX: { xs: '16px', sm: '24px', md: '32px' },
                boxSizing: 'border-box'
            }}
        >
            <Header />
            <Typography variant="h4" textAlign="center" marginY={4}>
                Airbridge Curso de Idiomas
            </Typography>
            <Typography variant="h5" marginY={2}>
                Inglês
            </Typography>
            <Typography variant="body1" marginY={2}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </Typography>
            <Button
                onClick={() => {
                    if (lastLevel !== null) {
                        handleClick(lastLevel);
                    }
                }}
                disabled={lastLevel === null}
                variant="contained"
                color="primary"
                fullWidth
                sx={{ marginY: 2 }}
            >
                Continue where I left off
            </Button>
            <Grid container spacing={2}>
                {/* Níveis Básico */}
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(1)}
                        variant="outlined"
                        color="primary"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'primary.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Basic 1</Typography>
                        <Typography variant="body2">31 videos</Typography>
                    </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(2)}
                        variant="outlined"
                        color="primary"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'primary.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Basic 2</Typography>
                        <Typography variant="body2">32 videos</Typography>
                    </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(3)}
                        variant="outlined"
                        color="primary"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'primary.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Basic 3</Typography>
                        <Typography variant="body2">30 videos</Typography>
                    </Button>
                </Grid>

                {/* Níveis Intermediário */}
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(4)}
                        variant="outlined"
                        color="secondary"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'secondary.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Intermediate 1</Typography>
                        <Typography variant="body2">28 videos</Typography>
                    </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(5)}
                        variant="outlined"
                        color="secondary"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'secondary.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Intermediate 2</Typography>
                        <Typography variant="body2">29 videos</Typography>
                    </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(6)}
                        variant="outlined"
                        color="secondary"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'secondary.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Intermediate 3</Typography>
                        <Typography variant="body2">27 videos</Typography>
                    </Button>
                </Grid>

                {/* Níveis Avançado */}
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(7)}
                        variant="outlined"
                        color="success"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'success.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Advanced 1</Typography>
                        <Typography variant="body2">26 videos</Typography>
                    </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(8)}
                        variant="outlined"
                        color="success"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'success.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Advanced 2</Typography>
                        <Typography variant="body2">25 videos</Typography>
                    </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Button
                        onClick={() => handleClick(9)}
                        variant="outlined"
                        color="success"
                        fullWidth
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '20px',
                            textTransform: 'none'
                        }}
                    >
                        <Avatar sx={{ bgcolor: 'success.main', mb: 1 }}>
                            <PlayArrowIcon />
                        </Avatar>
                        <Typography variant="h6">Advanced 3</Typography>
                        <Typography variant="body2">24 videos</Typography>
                    </Button>
                </Grid>
            </Grid>
        </Box>
    )
}

export default Course