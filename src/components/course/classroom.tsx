import React, { useEffect } from "react";
import { Box, Button, Typography } from "@mui/material";

interface PageProps {
    classRoom: number | string | undefined;
    goBack: () => void | undefined;
    params: { slug: string | undefined };
    searchParams: { [key: string]: string | string[] | undefined };
}

const Classroom: React.FC<PageProps> = ({ classRoom, goBack }) => {
    useEffect(() => {
        // Aqui você pode chamar a função para fazer a solicitação HTTP
        // httpRequest();
    }, []);

    // Função para a solicitação HTTP, você pode implementá-la conforme necessário
    const httpRequest = async () => {
        // Implementação da solicitação HTTP
    };

    return (
        <Box
            sx={{
                width: '80%', margin: 'auto', paddingBottom: '100px'
            }}
        >
            <Button onClick={goBack}>Go Back</Button>
            <Typography>Aula {classRoom}</Typography>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/PqvaEVV_zNg?si=t_rYPv-scLpawiSn" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </Box>
    );
};

export default Classroom;
