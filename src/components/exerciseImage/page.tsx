import { Box, Typography, TextField, Button, List, ListItem, ListItemText } from "@mui/material";
import { useState, useEffect } from "react";

interface ImageTextExerciseProps {
    imageUrl: string
    correctAnswers: string[]
    onNext: () => void
}

const ImageTextExercise: React.FC<ImageTextExerciseProps> = ({ imageUrl, correctAnswers, onNext }) => {
    const [userAnswer, setUserAnswer] = useState('')
    const [correctItems, setCorrectItems] = useState<string[]>([])
    const [incorrectItems, setIncorrectItems] = useState<string[]>([])
    const [timer, setTimer] = useState(0)
    const [showCongrats, setShowCongrats] = useState(false)

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUserAnswer(event.target.value.toLowerCase().trim())
    }

    const handleSubmit = () => {
        if (correctAnswers.includes(userAnswer)) {
            setCorrectItems([...correctItems, userAnswer])
            setUserAnswer('')
        } else {
            setIncorrectItems([...incorrectItems, userAnswer])
            setUserAnswer('')
        }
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
        
        if (correctItems.length === correctAnswers.length) {
            setShowCongrats(true)
            return clearInterval(intervalId)
        }
        return () => {
            clearInterval(intervalId)
        }
    }, [correctItems, correctAnswers])

    const handleNext = () => {
        handleRestart()
        onNext()
    }

    const handleRestart = () => {
        setCorrectItems([])
        setIncorrectItems([])
        setTimer(0)
        setShowCongrats(false)
    }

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
                    onKeyPress={handleKeyPress}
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
                     textAlign: 'center'
                 }}
             >
                 <Typography variant="h4">Parabéns! Você acertou tudo!</Typography>
                 <Typography variant="h5">Quantidade de erros: {incorrectItems.length}</Typography>
                 <Typography variant="h5">Tempo decorrido: {timer} segundos</Typography>
                 {/* <Button variant="contained" onClick={handleRestart}>Continuar</Button>  */}
                 <Button variant="contained" onClick={handleNext}>Voltar a página inicial</Button>
                 {/* lista única e só muda cor de acerto e erro, se digitar mesma resposta não deixa comitar, texto em branco ou espaço  */}
             </Box>
            )}
        </Box>
    )
}

export default ImageTextExercise
