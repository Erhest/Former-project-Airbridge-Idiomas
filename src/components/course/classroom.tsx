"use client"
import { Box, Button, Typography } from "@mui/material";

import { useEffect, useState } from "react";

export default function Classroom(props: Object) {
    const { classRoom, goBack } = props

    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }

    return (
        <Box
            sx={{
                width: '80%', margin: 'auto', paddingBottom: '100px'
            }}
        >
            <Button onClick={goBack}>Go Back</Button>
            <Typography>Aula {classRoom}</Typography>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/PqvaEVV_zNg?si=t_rYPv-scLpawiSn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Box>
    );
}
