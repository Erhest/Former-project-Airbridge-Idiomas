import React, { useEffect, useState } from "react"
import { Box, Button, Typography, Grid } from "@mui/material"

interface ClassroomProps {
    level: string | string[] | undefined
}

const Classroom: React.FC<ClassroomProps> = ({ level }) => {
    const [lastLevel, setLastLevel] = useState<number | null>(null)

    useEffect(() => {
        httpRequest()
    }, [])

    const httpRequest = async () => {
        try {
            const response = await fetch('/api/last-level')
            const data = await response.json()
            setLastLevel(data.lastLevel)
        } catch (error) {
            console.error("Failed to fetch last level:", error)
        }
    }

    const goToVideos = (index: number) => {
        window.location.href = `/videos`
    }

    return (
        <Box
            sx={{
                padding: '16px',
                bgcolor: '#1e1e1e',
                color: '#fff',
                minHeight: '100vh',
                boxSizing: 'border-box'
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 4
                }}
            >
                <Typography variant="h4">AIRBRIDGE CURSO DE IDIOMAS</Typography>
                <Box component="img" src="/path/to/icon.png" alt="Icon" sx={{ width: '40px', height: '40px' }} />
            </Box>

            <Typography variant="h5" sx={{ mb: 2 }}>Basic {level}</Typography>
            <Button variant="contained" sx={{ mb: 4 }}>Download PDF</Button>

            <Typography variant="body1" sx={{ mb: 2 }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Typography>

            <Typography variant="body1" sx={{ mb: 4 }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Typography>

            <Grid container spacing={2}>
                {[...Array(32)].map((_, index) => (
                    <Grid item xs={4} sm={2} key={index}>
                        <Button
                            variant="contained"
                            sx={{
                                width: '100%',
                                padding: '20px',
                                textAlign: 'center',
                                bgcolor: '#333',
                                color: '#fff',
                                borderRadius: '8px'
                            }}
                            onClick={() => goToVideos(index + 1)}
                        >
                            Class {index + 1}
                        </Button>
                    </Grid>
                ))}
            </Grid>

            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mt: 4
                }}
            >
                <Button variant="contained" color="primary">Test</Button>
                <Button variant="contained" color="secondary" onClick={() => goToVideos(1)}>Go to Videos</Button>
            </Box>

            <Box
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    width: '100%',
                    bgcolor: '#1e1e1e',
                    padding: '10px 0',
                    display: 'flex',
                    justifyContent: 'space-around'
                }}
            >
                <Box component="img" src="/path/to/icon1.png" alt="Icon 1" sx={{ width: '40px', height: '40px' }} />
                <Box component="img" src="/path/to/icon2.png" alt="Icon 2" sx={{ width: '40px', height: '40px' }} />
                <Box component="img" src="/path/to/icon3.png" alt="Icon 3" sx={{ width: '40px', height: '40px' }} />
                <Box component="img" src="/path/to/icon4.png" alt="Icon 4" sx={{ width: '40px', height: '40px' }} />
            </Box>
        </Box>
    )
}

export default Classroom
