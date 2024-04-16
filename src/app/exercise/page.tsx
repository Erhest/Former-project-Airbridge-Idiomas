"use client"
import ExerciseWords from "@/components/exercise/words";
import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Exercise(props: Object) {
    // const { Home } = props
    const router = useRouter()
    const {language, module} = props?.searchParams
    const [exercise, setExercise] = useState({
        title: 'Carro',
        words: ['bike', 'motor', 'house', 'test', 'car'],
        correct: ['car']
    })
    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }

    return (
        <Box>
            <Button onClick={() => router.push('/')}>Go Back</Button>
            <Typography>{language}</Typography>
            <Typography>{module}</Typography>
            <ExerciseWords item={exercise}/>
        </Box>
    );
}
