"use client"
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import ImageTextExercise from "../exerciseImage/page";

export default function Challenge(props: Object) {
    // const { challenge } = props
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
            />
        </Box>
    )
}
