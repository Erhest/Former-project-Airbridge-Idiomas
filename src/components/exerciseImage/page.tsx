import { Box, Typography, TextField, Button, List, ListItem, ListItemText } from "@mui/material";
import { useState, useEffect } from "react";

interface ImageTextExerciseProps {
    imageUrl: string;
    correctAnswers: string[]
}

const ImageTextExercise: React.FC<ImageTextExerciseProps> = ({ imageUrl, correctAnswers }) => {
    const [userAnswer, setUserAnswer] = useState('')
    const [submittedAnswers, setSubmittedAnswers] = useState<string[]>([])
    const [correctItems, setCorrectItems] = useState<string[]>([])
    const [incorrectItems, setIncorrectItems] = useState<string[]>([])
    const [timer, setTimer] = useState(0)

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUserAnswer(event.target.value)
    }

    const handleSubmit = () => {
        setSubmittedAnswers([...submittedAnswers, userAnswer.toLowerCase().trim()])
        setUserAnswer('')
    }

    useEffect(() => {
        const timerInterval = setInterval(() => {
            setTimer(prevTimer => prevTimer + 1)
        }, 1000)

        return () => clearInterval(timerInterval)
    }, [])

    useEffect(() => {
        const correct = correctAnswers.every(answer => submittedAnswers.includes(answer.toLowerCase().trim()))
        if (correct) {
            setCorrectItems([...correctItems, ...correctAnswers])
            setSubmittedAnswers([])
        } else if (submittedAnswers.length > 0) {
            setIncorrectItems([...incorrectItems, ...submittedAnswers])
            setSubmittedAnswers([])
        }
    }, [submittedAnswers]);

    return (
        <Box>
            <Box>
                <img src={imageUrl} alt="Imagem" width={200} height="auto" />
            </Box>
            <Box>
                <TextField
                    id="user-answer"
                    label="Resposta"
                    variant="outlined"
                    fullWidth
                    value={userAnswer}
                    onChange={handleChange}
                />
                <Button variant="contained" onClick={handleSubmit}>Enviar</Button>
            </Box>
            <Box>
                <Typography variant="h5">Itens corretos:</Typography>
                <List>
                    {correctItems.map((item, index) => (
                        <ListItem key={index} sx={{ color: 'green' }}>
                            <ListItemText primary={item} />
                        </ListItem>
                    ))}
                </List>
                <Typography variant="h5">Itens incorretos:</Typography>
                <List>
                    {incorrectItems.map((item, index) => (
                        <ListItem key={index} sx={{ color: 'red' }}>
                            <ListItemText primary={item} />
                        </ListItem>
                    ))}
                </List>
            </Box>
            <Typography variant="h5">Tempo decorrido: {timer} segundos</Typography>
        </Box>
    )
}

export default ImageTextExercise
