import React, { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import Classroom from "./classroom";

interface PageProps {
    level: number | string | undefined;
    goBack: () => void | undefined;
    params: { slug: string | undefined };
    searchParams: { [key: string]: string | string[] | undefined };
}

const Videos: React.FC<PageProps> = ({ level, goBack, params, searchParams }) => {
    const [classroom, setClassroom] = useState<number | null>(null);

    useEffect(() => {
        // Aqui você pode chamar a função para fazer a solicitação HTTP
        // httpRequest();
    }, []);

    const handleGoBack = () => {
        setClassroom(null);
    };

    const handleWatchVideo = () => {
        setClassroom(1);
    };

    // Função para a solicitação HTTP, você pode implementá-la conforme necessário
    const httpRequest = async () => {
        // Implementação da solicitação HTTP
    };

    if (classroom !== null) {
        return <Classroom classRoom={classroom} goBack={handleGoBack} />;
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
            <Button onClick={handleWatchVideo}>Watch video</Button>
        </Box>
    );
};

export default Videos;
