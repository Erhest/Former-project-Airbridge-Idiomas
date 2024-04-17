"use client"
import ExerciseWords from "@/components/exercise/words";
import { Box, Button, Typography, CircularProgress } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface PageProps {
    params: { slug: string };
    searchParams: { [key: string]: string | string[] | undefined };
}

export default function Exercise({ params, searchParams }: PageProps) {
    const router = useRouter()
    const { language, module } = searchParams
    const [indice, setIndice] = useState(0)
    const [exercises, setExercises] = useState([
        {
            title: 'Carro',
            words: ['bike', 'motor', 'house', 'test', 'car'],
            correct: ['car'],
            img: null,
            audio: null 
        },
        {
            title: 'Casa',
            words: ['bike', 'motor', 'house', 'test', 'car'],
            correct: ['house'],
            img: null,
            audio: null
        },
        {
            title: 'Moto',
            words: ['bike', 'motor', 'house', 'test', 'car'],
            correct: ['bike'],
            img: null,
            audio: null
        },
        {
            title: 'Veja a imagem e escolha a opção que melhor descreve ela',
            words: ['soccer', 'tv', 'guitar', 'brain', 'test'],
            correct: ['soccer'],
            img: 'https://airbridge.com.br/img/item1.jpg',
            audio: null
        },
        {
            title: 'Ouça o áudio e selecione a palavra dita correta',
            words: ['Pardon', 'test', 'ball', 'doll', 'pen'],
            correct: ['Pardon'],
            img: null,
            audio: 'https://airbridge.com.br/audios/Pardon.mp3'
        },
    ])

    const [error, setError] = useState(false)
    const [correctAnswer, setCorrectAnswer] = useState("")

    const exercise = exercises[indice]

    useEffect(() => {
        setError(false)
        setCorrectAnswer("")
    }, [indice]);

    const handleNextQuestion = () => {
        if (indice < exercises.length - 1) {
            setIndice(indice + 1)
        }
    }

    const handleAnswer = (answer: string) => {
        if (exercise.correct.includes(answer)) {
            handleNextQuestion()
        } else {
            setError(true);
            setCorrectAnswer(exercise.correct[0]);
        }
    }

    return (
        <Box>
            <Box>
                {exercise.img && (
                    <img src={exercise.img} alt="Imagem" width={200} height="auto" />
                )}
                {exercise.audio && (
                    <audio controls>
                        <source src={exercise.audio} type="audio/mpeg" />
                        Your browser does not support the audio element.
                    </audio>
                )}
                <Button onClick={() => router.push('/?menu=exercise')}>Go Back</Button>
                <Typography>{language}</Typography>
                <Typography>{module}</Typography>
                <ExerciseWords item={exercise} onAnswer={handleAnswer} />
            </Box>
            {error && (
            <Box
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    zIndex: 9999,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >
                <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6">Você errou!</Typography>
                    <Typography variant="body1">A resposta correta é: {correctAnswer}</Typography>
                    <Button variant="contained" onClick={handleNextQuestion}>Seguir</Button>
                </Box>
            </Box>
            )}

            <Box sx={{ position: 'fixed', bottom: 0, left: 0, width: '100%', p: 2 }}>
                <CircularProgress variant="determinate" value={(indice + 1) / exercises.length * 100} />
            </Box>
        </Box>
    )
}