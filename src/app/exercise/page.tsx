"use client"
import ExerciseWords from "@/components/exercise/words";
import { Box, Button, Typography, CircularProgress } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

//component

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
    const [correct, setCorrect] = useState(false)
    const [lives, setLives] = useState(3)

    const exercise = exercises[indice]

    useEffect(() => {
        setError(false)
        setCorrect(false)
    }, [indice]);

    const handleNextQuestion = () => {
        if (indice < exercises.length - 1) {
            setIndice(indice + 1)
        }
    }

    const handleAnswer = (answer: string) => {
        if (exercise.correct.includes(answer)) {
            setCorrect(true);
        } else {
            setError(true);
            setLives(lives - 1);
            if (lives === 1) {
                router.push('/?menu=main');
            }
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
            {(error || correct) && (
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        backgroundColor: error ? 'red' : 'green',
                        color: 'white',
                        textAlign: 'center',
                        padding: '10px',
                        zIndex: 1
                    }}
                >
                    {error && <Typography variant="h6">Você errou! A resposta certa é {exercise.correct}</Typography>}
                    {correct && <Typography variant="h6">Você acertou!</Typography>}
                    <Button variant="contained" onClick={handleNextQuestion}>Próximo</Button>
                </Box>
            )}

            <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', p: 2 }}>
                <Typography variant="h6" align="center">Progresso: {indice + 1}/{exercises.length}</Typography>
                <Typography variant="h6" align="center">Vidas: {lives}</Typography>
            </Box>
        </Box>
    )
}