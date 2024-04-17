import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

interface Item {
    title: string;
    words: string[];
    correct: string[];
}

interface ExerciseWordsProps {
    item: Item | null;
    onNextQuestion: (isCorrect: boolean) => void;
}

const ExerciseWords: React.FC<ExerciseWordsProps> = ({ item, onNextQuestion }) => {
    
    const handleAnswer = (answer: string) => {
        if (item && item.correct.includes(answer)) {
            onNextQuestion(true);
            alert('Acertou');
        } else {
            onNextQuestion(false);
            alert('Errou');
        }
    };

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
    );
};

export default ExerciseWords;
