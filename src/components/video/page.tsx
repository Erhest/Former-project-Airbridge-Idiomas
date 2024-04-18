// Video.tsx
import React from "react";
import { Box, Button, Typography } from "@mui/material";

interface VideoProps {
    onContinue: () => void
}

const Video: React.FC<VideoProps> = ({ onContinue }) => {
    return (
        <Box>
            <Typography variant="h4">Vídeo</Typography>
            {/* Inserir aqui o player de vídeo */}
            <Button onClick={onContinue} variant="contained">Ir para o Exercício</Button>
        </Box>
    )
}

export default Video
