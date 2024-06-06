import React, { useEffect, useState } from "react"
import { Avatar, Box, Button, Grid, Typography, CircularProgress } from "@mui/material"
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import Classroom from "./classroom"

const Course: React.FC = () => {
    const [level, setLevel] = useState<{ level: number, videoCount: number } | null>(null)
    const [lastLevel, setLastLevel] = useState<number | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        httpRequest()
    }, [])

    const handleGoBack = () => {
        setLevel(null)
    }

    const handleClick = (level: number, videoCount: number) => {
        setLevel({ level, videoCount })
    }

    const httpRequest = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await fetch('/api/last-level')
            if (!response.ok) {
                throw new Error(`Failed to fetch last level. Status: ${response.status}`)
            }
            const data = await response.json()
            setLastLevel(data.lastLevel)
        } catch (error) {
            console.error("Failed to fetch last level:", error)
            setError(`Failed to fetch last level: ${error?.message}`)
        } finally {
            setLoading(false)
        }
    }

    if (level !== null) {
        return <Classroom classRoom={level} goBack={handleGoBack} />
    }

    if (loading) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100vh',
                }}
            >
                <CircularProgress />
            </Box>
        )
    }

    if (!error) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100vh',
                    textAlign: 'center',
                    padding: '16px',
                }}
            >
                <Typography variant="h6" color="error">{error}</Typography>
                <Button variant="contained" onClick={httpRequest} sx={{ marginTop: '16px' }}>Retry</Button>
            </Box>
        )
    }

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: '1280px',
                margin: 'auto',
                paddingBottom: '100px',
                paddingX: { xs: '16px', sm: '24px', md: '32px' },
                boxSizing: 'border-box',
                overflow: 'hidden'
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
            <Typography variant="body1" marginY={2}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </Typography>

            <Grid container spacing={2} sx={{ marginTop: '24px' }}>
                {["Basic 1", "Basic 2", "Basic 3"].map((levelName, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Button
                            onClick={() => handleClick(index + 1, getVideoCount(index + 1))}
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
                            <Typography variant="h6">{levelName}</Typography>
                            <Typography variant="body2">{getVideoCount(index + 1)} videos</Typography>
                        </Button>
                    </Grid>
                ))}
                {["Intermediate 1", "Intermediate 2", "Intermediate 3"].map((levelName, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Button
                            onClick={() => handleClick(index + 4, getVideoCount(index + 4))}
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
                            <Typography variant="h6">{levelName}</Typography>
                            <Typography variant="body2">{getVideoCount(index + 4)} videos</Typography>
                        </Button>
                    </Grid>
                ))}
                {["Advanced 1", "Advanced 2", "Advanced 3"].map((levelName, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Button
                            onClick={() => handleClick(index + 7, getVideoCount(index + 7))}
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
                            <Typography variant="h6">{levelName}</Typography>
                            <Typography variant="body2">{getVideoCount(index + 7)} videos</Typography>
                        </Button>
                    </Grid>
                ))}
            </Grid>
        </Box>
    )
}

const getVideoCount = (level: number) => {
    if (level >= 1 && level <= 3) return 31
    if (level >= 4 && level <= 6) return 29
    if (level >= 7 && level <= 9) return 27
    return 0
}

export default Course