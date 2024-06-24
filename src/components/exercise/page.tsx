import { Box, Typography, TextField, Button, List, ListItem, ListItemText } from "@mui/material"
import { useState, useEffect } from "react"
import axiosInstance from "../../../axios"

interface ImageTextExerciseProps {
    imageUrl: string
    correctAnswers: string[]
    onNext: () => void
}

const ImageTextExercise: React.FC<ImageTextExerciseProps> = ({ imageUrl, correctAnswers, onNext }) => {
    const [userAnswer, setUserAnswer] = useState('')
    const [items, setItems] = useState<{ text: string, correct: boolean }[]>([])
    const [timer, setTimer] = useState(0)
    const [showCongrats, setShowCongrats] = useState(false)
    const [attempts, setAttempts] = useState(0)

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUserAnswer(event.target.value.trim())
    }

    const handleSubmit = () => {
        if (!userAnswer.trim() || items.some(item => item.text.toLowerCase() === userAnswer.toLowerCase())) {
            setUserAnswer('')
            return
        }

        const isCorrect = correctAnswers.includes(userAnswer.toLowerCase())
        setItems(prevItems => [...prevItems, { text: userAnswer, correct: isCorrect }])
        setUserAnswer('')
        setAttempts(prevAttempts => prevAttempts + 1)
    }

    const handleKeyPress = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'Enter') {
            handleSubmit()
        }
    }

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTimer(prevTimer => prevTimer + 1)
        }, 1000)

        // Check if all correct answers are included in items
        const allCorrectAnswersProvided = correctAnswers.every(correctAnswer =>
            items.some(item => item.text.toLowerCase() === correctAnswer.toLowerCase())
        )

        if (allCorrectAnswersProvided) {
            setShowCongrats(true)
            clearInterval(intervalId)
        }

        return () => {
            clearInterval(intervalId)
        }
    }, [items, correctAnswers])

    const handleNext = () => {
        handleRestart()
        onNext()
    }

    const handleRestart = () => {
        setItems([])
        setTimer(0)
        setShowCongrats(false)
        setAttempts(0)  
    }

    return (
        <Box sx={{ padding: '20px', backgroundColor: '#003974', color: '#fff', borderRadius: '8px' }}>
            <Box sx={{ textAlign: 'center' }}>
                <img src={imageUrl} alt="Imagem" width={200} height="auto" />
            </Box>
            <Box sx={{ mt: 2, mb: 2 }}>
                <TextField
                    id="user-answer"
                    label="Resposta"
                    variant="outlined"
                    fullWidth
                    value={userAnswer}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    sx={{
                        backgroundColor: '#fff',
                        borderRadius: '8px',
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                borderColor: '#005CBA',
                            },
                            '&:hover fieldset': {
                                borderColor: '#42ACFF',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: '#03C8FF',
                            },
                        },
                    }}
                />
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    sx={{
                        mt: 2,
                        backgroundColor: '#005CBA',
                        '&:hover': { backgroundColor: '#003974' },
                        color: '#fff',
                    }}
                >
                    Enviar
                </Button>
            </Box>
            <Box>
                <Typography variant="h5">Respostas:</Typography>
                <List>
                    {items.map((item, index) => (
                        <ListItem key={index} sx={{ color: item.correct ? '#42ACFF' : '#FF0000' }}>
                            <ListItemText primary={item.text} />
                        </ListItem>
                    ))}
                </List>
            </Box>
            <Typography variant="h5">Tentativas: {attempts}</Typography>
            <Typography variant="h5">Tempo decorrido: {timer} segundos</Typography>
            {showCongrats && (
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        color: 'white',
                        padding: '20px',
                        textAlign: 'center',
                        borderRadius: '8px'
                    }}
                >
                    <Typography variant="h4">Parabéns!</Typography>
                    <Typography variant="h5">Tempo decorrido: {timer} segundos</Typography>
                    <Button
                        variant="contained"
                        onClick={handleNext}
                        sx={{
                            mt: 2,
                            backgroundColor: '#005CBA',
                            '&:hover': { backgroundColor: '#003974' },
                            color: '#fff',
                        }}
                    >
                        Voltar a página inicial
                    </Button>
                </Box>
            )}
        </Box>
    )
}

export default ImageTextExercise
