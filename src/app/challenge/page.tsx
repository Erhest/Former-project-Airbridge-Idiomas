"use client"
import EndingScreen from "@/components/ending/page";
import ExerciseWords from "@/components/exercise/words";
import ImageTextExercise from "@/components/exerciseImage/page";
import OpeningScreen from "@/components/opening/page";
import TextExercise from "@/components/textExercise/page";
import { Box, Button, Typography, CircularProgress } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

//component

interface Item {
    title: string
    words: string[]
    correct: string[]
    img?: string | null
    audio?: string | null
}

interface ExerciseProps {
    exercise: Item;
}
interface PageProps {
    params: { slug: string }
    searchParams: { [key: string]: string | string[] | undefined }
}

export default function Exercise({ params, searchParams }: PageProps) {
    const router = useRouter()
    const { language, module } = searchParams
    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }

    return (
        <Box>
            <Typography>challenge</Typography>
            <ImageTextExercise
                imageUrl="https://airbridge.com.br/img/item1.jpg"
                correctAnswers={['cama', 'mesa', 'cadeira']}
                onNext={() => router.push('/?menu=3')}
            />
        </Box>
    )
}