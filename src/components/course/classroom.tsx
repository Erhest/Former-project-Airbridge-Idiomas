import React, { useState, useEffect } from "react"
import { Box, Button, Typography, Grid } from "@mui/material"
import Videos from "./videos"
import { useRouter } from "next/navigation";

interface ClassroomProps {
    classRoom: { level: number, videoCount: number }
    goBack: () => void
}

const levels = [
    "Basic 1", "Basic 2", "Basic 3",
    "Intermediate 1", "Intermediate 2", "Intermediate 3",
    "Advanced 1", "Advanced 2", "Advanced 3"
]

const Classroom: React.FC<ClassroomProps> = ({ classRoom, goBack }) => {
    const route = useRouter()
    const [lastLevel, setLastLevel] = useState<number | null>(null)
    const [selectedVideo, setSelectedVideo] = useState<number | null>(null)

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

    const handleClassSelect = (index: number) => {
        // setSelectedVideo(index)
        console.log(classRoom, lastLevel, index)
        return route.push(`/classroom?course=en&level=${classRoom.level}&classs=${index}`)
    }

    const levelName = levels[classRoom.level - 1] // Ajuste para exibir o nome correto do nível

    return (
        selectedVideo === null ? (
            <Box
                sx={{
                    padding: '16px',
                    bgcolor: '#003974',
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

                <Typography variant="h5" sx={{ mb: 2 }}>{levelName}</Typography>
                <Button variant="contained" sx={{ mb: 4, bgcolor: '#005CBA', '&:hover': { bgcolor: '#003974' } }}>Download PDF</Button>

                <Typography variant="body1" sx={{ mb: 2 }}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </Typography>

                <Typography variant="body1" sx={{ mb: 4 }}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </Typography>

                <Grid container spacing={2}>
                    {[...Array(classRoom.videoCount)].map((_, index) => (
                        <Grid item xs={4} sm={2} key={index}>
                            <Button
                                variant="contained"
                                sx={{
                                    width: '100%',
                                    padding: '20px',
                                    textAlign: 'center',
                                    bgcolor: '#42ACFF',
                                    color: '#fff',
                                    borderRadius: '8px',
                                    '&:hover': { bgcolor: '#03C8FF' }
                                }}
                                onClick={() => handleClassSelect(index + 1)}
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
                    <Button variant="contained" color="primary" sx={{ bgcolor: '#005CBA', '&:hover': { bgcolor: '#003974' } }}>Test</Button>
                    <Button variant="contained" color="secondary" sx={{ bgcolor: '#42ACFF', '&:hover': { bgcolor: '#03C8FF' } }}>Agende aula particular</Button>
                </Box>

                <Box
                    sx={{
                        position: 'fixed',
                        bottom: 0,
                        width: '100%',
                        bgcolor: '#003974',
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
        ) : (
            <Videos level={levelName} goBack={goBack} videoIndex={selectedVideo} />
        )
    )
}

export default Classroom