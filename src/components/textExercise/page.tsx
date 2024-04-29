import { Box, Typography, TextField, Button, CircularProgress } from "@mui/material";
import { useState } from "react";

interface TextExerciseProps {
    correctAnswer: string;
    onAnswer: (answer: string) => void
}

const TextExercise: React.FC<TextExerciseProps> = ({ correctAnswer, onAnswer }) => {
    const [userAnswer, setUserAnswer] = useState('')

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUserAnswer(event.target.value.trim());
    }

    const handleSubmit = () => {
        if (userAnswer.trim() !== '') {
            onAnswer(userAnswer)
            setUserAnswer('')
        }
    }

    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSubmit()
        }
    }

    return (
        <Box>
            <Typography variant="h5">Escreva a resposta:</Typography>
            <TextField
                id="user-answer"
                label="Resposta"
                variant="outlined"
                fullWidth
                value={userAnswer}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                inputProps={{ style: { textTransform: 'none' } }} 
            />
            <Button variant="contained" onClick={handleSubmit}>Enviar</Button>
        </Box>
    )
}

export default TextExercise