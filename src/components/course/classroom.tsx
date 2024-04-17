"use client"
import { Box, Button, Typography } from "@mui/material";

import { useEffect, useState } from "react";

interface PageProps {
    classRoom: number | string | any | undefined,
    goBack: () => void | any | undefined,
    params: { slug: string | any | undefined};
    searchParams: { [key: string]: string | string[] | any | undefined };
}

export default function Classroom({ classRoom, goBack, params, searchParams }: PageProps) {
    // console.log(goBack)
    // const { classRoom, goBack } = params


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
            <Button onClick={() => goBack()}>Go Back</Button>
            <Typography>Aula {classRoom}</Typography>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/PqvaEVV_zNg?si=t_rYPv-scLpawiSn" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </Box>
    );
}
