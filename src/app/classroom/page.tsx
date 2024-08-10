"use client"
import { Box, Button, Typography, Snackbar, IconButton } from "@mui/material";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import axiosInstance from "../../../axios";
import Material from "@/components/material/page";
import { ArrowBack } from "@mui/icons-material";
import { PageContext } from "@/contexts/PageProvider";
import { UserContext } from "@/contexts/UserProvider";

import Account from '@/components/account/page';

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
    const { page, updatePage } = useContext(PageContext)
    const { user } = useContext(UserContext)
    const course = '667410f8a557fa2dad807aef'
    const { level, classs } = searchParams
    const [classNumber, setClassNumber] = useState<number>(parseInt(classs) || 1)
    const [loading, setLoading] = useState<Boolean>(true)
    const [classroom, setClassroom] = useState<Array | null>([]);
    const [videoIndex, setVideoIndex] = useState<number>(classNumber);
    const lesson = classroom.filter((l) => l.number === videoIndex)[0]

    if (!user || !user._id) return router.push('/')

    useEffect(() => {
        httpRequest();
    }, [])

    const handlePrevious = () => {
        setVideoIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : prevIndex))
    }

    const handleNext = () => {
        setVideoIndex((prevIndex) => (prevIndex < classroom.length - 1 ? prevIndex + 1 : prevIndex))
        handleUpdateContinue()
    }

    const handleUpdateContinue = async () => {
        try {
            let cont = `classroom?course=en&level=${level}&classs=${videoIndex+1}`
            const body = {
                _id: user?._id,
                cont: cont
            }
            console.log(body)
            await axiosInstance.put(`/user/update-continue`, body)
        } catch (error) {
            console.log(error)
        }

    }
    const handleGoBackPage = () => {
        updatePage(0)
        return router.push('/')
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

    const handlePageModule = () => {

    }

    if (loading)
        return <Typography>loading</Typography>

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
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 2,
                    margin: 2
                }}
            >
                <Button variant="text" startIcon={<ArrowBack />} onClick={handleGoBackPage}>
                    To go back
                </Button>
                <Typography variant="subtitle1" component="h1" textAlign="center">
                    {lesson?.title}
                </Typography>
                <Typography variant="body1" component="h2" textAlign="center" textTransform="uppercase">
                    {level}
                </Typography>
            </Box>
            <Box textAlign="center" sx={{ marginBottom: '20px', position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%' }}>
                <iframe
                    src={`https://www.youtube.com/embed/${lesson?.video}`}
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
                <Typography variant="subtitle1">{lesson?.title}</Typography>
                <Typography variant="body2">{lesson?.description}</Typography>
            </Box>
            <Box display="flex" justifyContent="center" flexWrap="wrap" gap={2} sx={{ width: '90%', margin: 'auto', marginTop: '20px', fontSize: "0.8em" }}>
                <Button variant="contained" color="secondary" onClick={handlePrevious} disabled={videoIndex < 2}>
                    Previous
                </Button>
                <Button variant="contained" color="primary" onClick={handlePrevious}>
                    E-Book
                </Button>
                <Button variant="contained" color="secondary" onClick={handleNext} disabled={videoIndex + 1 === classroom.length}>
                    Next
                </Button>
            </Box>
            {videoIndex + 1 === classroom.length
                && 
                <Button variant="text" sx={{marginY: 2}} onClick={handleGoBackPage}>
                    Module finished. Click here to return to the course area
                </Button>
            }
            <Material lesson={lesson} />
        </Box>
    )
}