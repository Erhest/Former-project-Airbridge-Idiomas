import React from "react";
import { Box, Button, Typography } from "@mui/material";

interface EndingScreenProps {
    onRestart: () => void
    timer: number
    lives: number
}

const EndingScreen: React.FC<EndingScreenProps> = ({ onRestart, timer, lives }) => {
    return (
        <Box>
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
                <Typography variant="h4">Parabéns!</Typography>
                <Typography variant="h5">Tempo decorrido: {timer} segundos</Typography>
                <Typography variant="h5">Número de tentativas restantes: {lives}</Typography>
                <Button variant="contained" onClick={onRestart}>Voltar à página inicial</Button>
            </Box>
        </Box>
    )
}

export default EndingScreen