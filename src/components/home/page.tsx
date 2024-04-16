"use client"
import { Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";

export default function Home(props: Object) {
    // const { Home } = props
    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }
    
    return (
        <Box>
            <Typography>Home</Typography>
            <Button>Aula Ao vivo</Button>
            <Button>Agendar aula</Button>
            <Box>
                <Typography>Meu desempenho</Typography>
                <Typography>Gráfico</Typography>
            </Box>
        </Box>
    );
}
