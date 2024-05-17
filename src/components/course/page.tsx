import React, { useEffect, useState } from "react";
import { Avatar, Box, Button, Grid, Typography } from "@mui/material";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Videos from "./videos";

interface CourseProps {
    // Defina os tipos corretos para as props, se necessário
}

const Course: React.FC<CourseProps> = (props) => {
    const [level, setLevel] = useState<number | null>(null);
    const [lastLevel, setLastLevel] = useState<number | null>(null);

    useEffect(() => {
        httpRequest();
    }, []);

    const handleGoBack = () => {
        setLevel(null);
    }

    const handleClick = (level: number) => {
        setLevel(level);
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
        return <Videos level={level} goBack={handleGoBack} />
    }

    return (
        <Box
            sx={{
                width: { xs: '100%', md: '80%' },
                margin: 'auto',
                paddingBottom: '100px',
                paddingX: { xs: '10px', md: '0' }
            }}
        >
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

                {/* Adicione mais itens conforme necessário */}
            </Grid>
        </Box>
    )
}

export default Course