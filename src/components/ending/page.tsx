import React from "react";
import { Box, Button, Typography } from "@mui/material";

interface EndingScreenProps {
    onRestart: () => void;
}

const EndingScreen: React.FC<EndingScreenProps> = ({ onRestart }) => {
    return (
        <Box>
            <Typography variant="h4">Parabéns! Você completou o exercício!</Typography>
            <Button onClick={onRestart} variant="contained">Reiniciar</Button>
        </Box>
    )
}

export default EndingScreen;
