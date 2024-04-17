"use client"
import { Box, Button, Typography } from "@mui/material";

import { useEffect, useState } from "react";
import Classroom from "./classroom";

interface PageProps {
    level: number | string | any | undefined,
    goBack: () => void | any | undefined,
    params: { slug: string | any | undefined};
    searchParams: { [key: string]: string | string[] | any | undefined };
}

export default function Videos({ level, goBack, params, searchParams }: PageProps) {
    const [classroom, setClassroom] = useState<number | any>('')
    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }

    const handleGoBack = () => {
        setClassroom('')
    }
    if (classroom)
        return <Classroom classRoom={classroom} goBack={handleGoBack} />
    return (
        <Box
            sx={{
                width: '80%', margin: 'auto', paddingBottom: '100px'
            }}
        >
            <Button onClick={goBack}>Go Back</Button>
            <Typography>List Videos</Typography>
            <Typography>Module {level}</Typography>
            <Button onClick={() => setClassroom(1)}>Watch video</Button>
        </Box>
    );
}
