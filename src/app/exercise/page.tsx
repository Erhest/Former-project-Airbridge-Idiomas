"use client"
import ExerciseWords from "@/components/exercise/words";
import { Box, Button, Typography } from "@mui/material";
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
            correct: ['car']
        },
        {
            title: 'Casa',
            words: ['bike', 'motor', 'house', 'test', 'car'],
            correct: ['house']
        },
        {
            title: 'Moto',
            words: ['bike', 'motor', 'house', 'test', 'car'],
            correct: ['bike']
        },
        {
            title: 'Play',
            img: ['https://airbridge.com.br/img/item1.jpg'],
            words: ['soccer', 'tv', 'guittar', 'brain', 'test'],
            correct: ['soccer']
        },
        {
            title: 'Play',
            audio: ['https://airbridge.com.br/audios/Pardon.mp3'],
            words: ['Pardon', 'test', 'ball', 'doll', 'pen'],
            correct: ['Pardon']
        },
    ])

    const exercise = exercises[indice]

    useEffect(() => {
        // httpRequest()
    }, [])

    const handleNextQuestion = (isCorrect: boolean) => {
        if (isCorrect) {
            if (indice < exercises.length - 1) {
                setIndice(indice + 1);
            }
        } else {
            // setError
        }
    }


    return (
        <Box>
            <Box>
                <img src='https://airbridge.com.br/img/item1.jpg' alt='image' width={200} height='auto' /> 
                <br />
                <audio controls autoplay={true}>    
                    <source src="https://airbridge.com.br/audios/Pardon.mp3" type="audio/mpeg" />
                    Your browser does not support the audio element.
                </audio>
                        <br />
                        <Button onClick={() => router.push('/?menu=exercise')}>Go Back</Button>
                        <Typography>{language}</Typography>
                        <Typography>{module}</Typography>
                        <ExerciseWords item={exercise} onNextQuestion={handleNextQuestion} />
                    </Box>
            </Box>
            )
}
