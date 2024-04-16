"use client"
import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ExerciseWords(props: Object) {
    const { item } = props


    const handleAnswer = async (answer: String) => {
        if (answer == item.correct)
            alert('Acertou')
        else
            alert('Errou')
    }

    return (
        <Box>
            <Typography align="center">{item?.title}</Typography>
            <Box
                sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center', gap: 2
                }}
            >
                {
                    item?.words.map((item, i) => (
                        <Button
                            key={i}
                            onClick={() => handleAnswer(item)}
                        >
                            {item}
                        </Button>
                    ))
                }
            </Box>
        </Box>
    );
}
