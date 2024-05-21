import React, { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import Classroom from "./classroom";
import MeusCursos from "./myCourses"; // Importe o componente MeusCursos

interface PageProps {
    level: number | string | undefined;
    goBack: () => void | undefined;
}

const Videos: React.FC<PageProps> = ({ level, goBack }) => {
    const [classroom, setClassroom] = useState<number | null>(null)

    useEffect(() => {
        // Aqui você pode chamar a função para fazer a solicitação HTTP
        // httpRequest();
    }, [])

    const handleGoBack = () => {
        setClassroom(null)
    }

    const handleWatchVideo = () => {
        setClassroom(1)
    }

    // Função para a solicitação HTTP, você pode implementá-la conforme necessário
    const httpRequest = async () => {
        // Implementação da solicitação HTTP
    }

    if (classroom !== null) {
        return <Classroom classRoom={classroom} goBack={handleGoBack} />
    }

    return (
        <Box
            sx={{
                width: '80%', margin: 'auto', paddingBottom: '100px'
            }}
        >
            <Button onClick={goBack}>Go Back</Button>
            <Typography>List Videos</Typography>
            <Typography>Module {level}</Typography>
            <Button onClick={handleWatchVideo}>Voltar para sala de aula</Button>
            <Box textAlign="center">
                <iframe
                    width="100%"
                    height="515"
                    src="https://www.youtube.com/embed/PqvaEVV_zNg?si=t_rYPv-scLpawiSn"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                ></iframe>
            </Box>
            <MeusCursos /> {/* Inclua o componente MeusCursos */}
        </Box>
    )
}

export default Videos