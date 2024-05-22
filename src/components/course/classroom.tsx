import React, { useEffect, useState } from "react";
import { Box, Button, Grid, Typography, Link } from "@mui/material";
import Videos from "./videos" // Importa o componente Videos

interface PageProps {
    classRoom: number | string | undefined;
    goBack: () => void | undefined;
}

const Classroom: React.FC<PageProps> = ({ classRoom, goBack }) => {
    const [selectedClass, setSelectedClass] = useState<number | null>(null)

    useEffect(() => {
        // Aqui você pode chamar a função para fazer a solicitação HTTP
        // httpRequest();
    }, [])

    const handleClassClick = (classNumber: number) => {
        setSelectedClass(classNumber)
    }

    const handleGoBackToClasses = () => {
        setSelectedClass(null)
    }

    // Função para a solicitação HTTP, você pode implementá-la conforme necessário
    const httpRequest = async () => {
        // Implementação da solicitação HTTP
    }

    if (selectedClass !== null) {
        return <Videos level={classRoom} goBack={handleGoBackToClasses} />;
    }

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: '1280px',
                margin: 'auto',
                paddingBottom: '100px',
                paddingX: { xs: '16px', sm: '24px', md: '32px' },
                overflowY: 'auto',
                boxSizing: 'border-box'
            }}
        >
            <Box display="flex" justifyContent="space-between" alignItems="center" my={2} flexWrap="wrap">
                <Typography variant="h4" component="h1">
                    Basic 1
                </Typography>
                <Link href="/download/pdf" underline="hover" variant="body2" sx={{ marginTop: { xs: 2, sm: 0 } }}>
                    Download PDF
                </Link>
            </Box>
            <Typography variant="body1" my={2}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </Typography>
            <Grid container spacing={2}>
                {[...Array(32).keys()].map((index) => (
                    <Grid item xs={6} sm={4} md={3} key={index}>
                        <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            sx={{ padding: '20px', textTransform: 'none' }}
                            onClick={() => handleClassClick(index + 1)}
                        >
                            <Typography variant="h6">Class {index + 1}</Typography>
                        </Button>
                    </Grid>
                ))}
            </Grid>
            <Box display="flex" justifyContent="space-between" alignItems="center" my={4} flexDirection={{ xs: 'column', md: 'row' }}>
                <Button
                    variant="contained"
                    color="primary"
                    sx={{ width: { xs: '100%', md: 'auto' }, mb: { xs: 2, md: 0 }, mr: { md: 2 } }}
                >
                    Test
                </Button>
                <Button
                    variant="outlined"
                    color="primary"
                    sx={{ width: { xs: '100%', md: 'auto' } }}
                >
                    Agende aula particular
                </Button>
            </Box>
            <Box textAlign="center" my={4}>
                <Button onClick={goBack} variant="contained" color="secondary">
                    Go Back
                </Button>
            </Box>
            <Box textAlign="center">
                <iframe
                    width="100%"
                    height="315"
                    src="https://www.youtube.com/embed/PqvaEVV_zNg?si=t_rYPv-scLpawiSn"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    style={{ borderRadius: '8px', maxWidth: '100%' }}
                ></iframe>
            </Box>
        </Box>
    )
}

export default Classroom