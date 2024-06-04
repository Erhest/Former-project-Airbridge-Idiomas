import React, { useState } from "react"
import { Box, Button, Typography } from "@mui/material"
import MeusCursos from "./myCourses"

interface VideosProps {
    level: string | string[] | undefined
    goBack: () => void
    videoIndex: number
}

const Videos: React.FC<VideosProps> = ({ level, goBack, videoIndex: initialVideoIndex }) => {
    const [videoIndex, setVideoIndex] = useState<number>(initialVideoIndex)

    const videos = [
        "https://www.youtube.com/embed/PqvaEVV_zNg?si=t_rYPv-scLpawiSn",
        "https://www.youtube.com/embed/another_video_id",
        "https://www.youtube.com/embed/yet_another_video_id"
    ]

    const handlePrevious = () => {
        setVideoIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : prevIndex))
    }

    const handleNext = () => {
        setVideoIndex((prevIndex) => (prevIndex < videos.length - 1 ? prevIndex + 1 : prevIndex))
    }

    return (
        <Box
            sx={{
                width: '90%',
                margin: 'auto',
                paddingBottom: '50px',
                '@media (max-width: 600px)': {
                    width: '95%',
                    paddingBottom: '30px',
                },
            }}
        >
            <Button onClick={goBack} sx={{ marginBottom: '10px', bgcolor: '#003974', '&:hover': { bgcolor: '#005CBA' } }}>Go Back</Button>
            <Typography variant="h5" sx={{ marginBottom: '10px' }}>List Videos</Typography>
            <Typography variant="h6" sx={{ marginBottom: '20px' }}>Module {level}</Typography>
            <Box textAlign="center" sx={{ marginBottom: '20px', position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%' }}>
                <iframe
                    src={videos[videoIndex - 1]} // Ajuste o índice para corresponder ao array (0-based)
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        borderRadius: '8px'
                    }}
                ></iframe>
            </Box>
            <Box display="flex" justifyContent="space-between" sx={{ marginTop: '20px' }}>
                <Button variant="contained" color="secondary" onClick={handlePrevious} disabled={videoIndex === 1} sx={{ bgcolor: '#42ACFF', '&:hover': { bgcolor: '#03C8FF' } }}>
                    Anterior
                </Button>
                <Button variant="contained" color="secondary" onClick={handleNext} disabled={videoIndex === videos.length} sx={{ bgcolor: '#42ACFF', '&:hover': { bgcolor: '#03C8FF' } }}>
                    Próximo
                </Button>
            </Box>
            <Box sx={{ marginTop: '20px' }}>
                <MeusCursos />
            </Box>
        </Box>
    )
}

export default Videos
