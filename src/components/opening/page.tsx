import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import Book from "../book/page";
import Video from "../video/page";

interface OpeningScreenProps {
    onContinue: () => void;
    onBook: () => void;
    onVideo: () => void;
    options?: number[]
}

const OpeningScreen: React.FC<OpeningScreenProps> = ({ onContinue, onBook, onVideo, options = [1, 2, 3] }) => {
    return (
        <Box
            sx={{
                width: '100%',
                height: '90vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                padding: 5,
                textAlign: 'center'
            }}
        >
            <Typography variant="h4" my={2}>Bem-vindo ao Exercício!</Typography>
            <Typography variant="body1" my={2}>Escolha uma opção para começar:</Typography>
            <Box sx={{ width: '80%', maxWidth: '500px', margin: '10px auto', display: 'flex', flexDirection: 'column', gap: 2, justifyContent: 'center' }}>
                {options.includes(1) && <Button onClick={onContinue} variant="contained">Continuar</Button>}
                {options.includes(2) && <Button onClick={onBook} variant="contained">Livro</Button>}
                {options.includes(3) && <Button onClick={onVideo} variant="contained">Vídeo</Button>}
            </Box>
        </Box>
    )
}

export default OpeningScreen