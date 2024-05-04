import React, { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";

interface Item {
    title: string;
    words: string[]
    correct: string[]
}

interface ExerciseWordsProps {
    item: Item | null
    onAnswer: (answer: string) => void
}

const ExerciseWords: React.FC<ExerciseWordsProps> = ({ item, onAnswer }) => {
    const [disabled, setDisabled] = useState(false)
    const [selectedOption, setSelectedOption] = useState<string | null>(null)

    const handleAnswer = (answer: string) => {
        setSelectedOption(answer)
    }

    useEffect(() => {
        setDisabled(false)
    }, [item])

    return (
        <Box>
            <Typography align="center">{item?.title}</Typography>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-evenly",
                    alignItems: "center",
                    gap: 2,
                    overflowX: "hidden",
                }}
            >
                {item?.words.map((word, i) => (
                    <Button
                        key={i}
                        disabled={disabled || selectedOption !== null}
                        onClick={() => handleAnswer(word)}
                    >
                        {word}
                    </Button>
                ))}
            </Box>
            <Box sx={{ position: "absolute", bottom: 0, left: 0, width: "97.8%", p: 2, backgroundColor: "white", borderTop: "1px solid #ccc" }}>
                <Button
                    variant="contained"
                    disabled={!selectedOption}
                    onClick={() => onAnswer(selectedOption || "")}
                >
                    Responder
                </Button>
            </Box>
        </Box>
    )
}

export default ExerciseWords
