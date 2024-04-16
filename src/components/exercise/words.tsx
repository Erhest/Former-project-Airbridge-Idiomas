"use client"
import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

export default function ExerciseWords({ item, onNextQuestion }) {
    const handleAnswer = (answer) => {
        if (item.correct.includes(answer)) {
            onNextQuestion(true)
            alert('Acertou')
        } else {
            onNextQuestion(false)
            alert('Errou')
        }
    }

    return (
        <Box>
            <Typography align="center">{item?.title}</Typography>
            <Box
                sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center', gap: 2
                }}
            >
                {item?.words.map((word, i) => (
                    <Button
                        key={i}
                        onClick={() => handleAnswer(word)}
                    >
                        {word}
                    </Button>
                ))}
            </Box>
        </Box>
    )
}