"use client"
import { Box, Button, Typography } from "@mui/material";

import { useEffect, useState } from "react";
import Classroom from "./classroom";

export default function Videos(props: Object) {
    const { module, goBack } = props
    const [classroom, setClassroom] = useState('')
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
            <Typography>Module {module}</Typography>
            <Button onClick={() => setClassroom(1)}>Watch video</Button>
        </Box>
    );
}
