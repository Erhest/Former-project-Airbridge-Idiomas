"use client"
import { Box, Button, Typography, Snackbar } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axiosInstance from "../../../axios";
import Material from "@/components/material/page";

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

export default function Classroom({ searchParams }: PageProps) {
    const router = useRouter()
    const course = '667410f8a557fa2dad807aef'
    const { level, classs } = searchParams
    const [classNumber, setClassNumber] = useState<number>(parseInt(classs) || 1)
    const [loading, setLoading] = useState<Boolean>(true)
    const [classroom, setClassroom] = useState<Array | null>([]);
    const lesson = classroom.filter((l) => l.number === classNumber)[0]
    const [videoIndex, setVideoIndex] = useState<number>(0);

    useEffect(() => {
        // Aqui você pode chamar a função para fazer a solicitação HTTP
        httpRequest();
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
        try {
            setLoading(true)
            const body = {
                course: course,
                module: level
            }
            const response = await axiosInstance.post(`/course/attend-class`, body)
            console.log(response.data)
            setClassroom(response.data)
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false)
        }

    }
    if (loading)
        return <Typography>loading</Typography>

    console.log(lesson.video)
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
            {/* <Typography variant="h5" sx={{ marginBottom: '10px' }}>List Videos</Typography>
            <Typography variant="h6" sx={{ marginBottom: '20px' }}>Module {level}</Typography>
            <Button variant="contained" color="primary" onClick={handleWatchVideo} sx={{ marginBottom: '20px' }}>Voltar para sala de aula</Button> */}
            <Box textAlign="center" sx={{ marginBottom: '20px', position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%' }}>
                <iframe
                    src={`https://www.youtube.com/embed/${lesson.video}`}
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
            <Box>
                <Typography variant="subtitle1">{lesson.title}</Typography>
                <Typography variant="body2">{lesson.description}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" sx={{ width: '50%', margin: 'auto', marginTop: '20px' }}>
                <Button variant="contained" color="secondary" onClick={handlePrevious} disabled={classNumber === 1}>
                    Anterior
                </Button>
                <Button variant="contained" color="secondary" onClick={handleNext} disabled={classNumber === classroom.length}>
                    Próximo
                </Button>
            </Box>
            <Material lesson={lesson} />
        </Box>
    )
}