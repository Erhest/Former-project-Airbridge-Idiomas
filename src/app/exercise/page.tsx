"use client"
import ExerciseWords from "@/components/exercise/words";
import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// http://localhost:3000

export default function Exercise(props: Object) {
    const router = useRouter()
    const { language, module } = props?.searchParams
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
        }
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
                <Button onClick={() => router.push('/')}>Go Back</Button>
                <Typography>{language}</Typography>
                <Typography>{module}</Typography>
                <ExerciseWords item={exercise} onNextQuestion={handleNextQuestion} />
            </Box>
        </Box>
    )
}
