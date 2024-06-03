"use client"
import { Box, Button, Typography, Snackbar } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MeusCursos from "@/components/course/myCourses";

//component
interface Item {
    title: string
    words: string[]
    correct: string[]
    img?: string | null
    audio?: string | null
    type: 1 | 2
}

interface ExerciseProps {
    exercise: Item;
}

interface PageProps {
    searchParams: { [key: string]: string | string[] | undefined }
}

export default function Classroom({searchParams}: PageProps) {
    const router = useRouter()
    const { course, level, classs } = searchParams
    const [classroom, setClassroom] = useState<number | null>(parseInt(classs));
    const [videoIndex, setVideoIndex] = useState<number>(0);

    const videos = [
        "https://www.youtube.com/embed/PqvaEVV_zNg?si=t_rYPv-scLpawiSn",
        "https://www.youtube.com/embed/another_video_id",
        "https://www.youtube.com/embed/yet_another_video_id"
    ] // Lista de URLs de vídeos

    useEffect(() => {
        // Aqui você pode chamar a função para fazer a solicitação HTTP
        // httpRequest();
    }, [])

    const handleGoBack = () => {
        setClassroom(null)
    }

    const handleWatchVideo = () => {
        setClassroom(1)
    }

    const handlePrevious = () => {
        setVideoIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : prevIndex))
    }

    const handleNext = () => {
        setVideoIndex((prevIndex) => (prevIndex < videos.length - 1 ? prevIndex + 1 : prevIndex))
    }

    // Função para a solicitação HTTP, você pode implementá-la conforme necessário
    const httpRequest = async () => {
        // Implementação da solicitação HTTP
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
            {/* <Button onClick={goBack} sx={{ marginBottom: '10px' }}>Go Back</Button> */}
            <Typography variant="h5" sx={{ marginBottom: '10px' }}>List Videos</Typography>
            <Typography variant="h6" sx={{ marginBottom: '20px' }}>Module {level}</Typography>
            <Button variant="contained" color="primary" onClick={handleWatchVideo} sx={{ marginBottom: '20px' }}>Voltar para sala de aula</Button>
            <Box textAlign="center" sx={{ marginBottom: '20px', position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%' }}>
                <iframe
                    src={videos[videoIndex]}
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
                <Button variant="contained" color="secondary" onClick={handlePrevious} disabled={videoIndex === 0}>
                    Anterior
                </Button>
                <Button variant="contained" color="secondary" onClick={handleNext} disabled={videoIndex === videos.length - 1}>
                    Próximo
                </Button>
            </Box>
            <Box sx={{ marginTop: '20px' }}>
                <MeusCursos />
            </Box>
        </Box>
    )
}