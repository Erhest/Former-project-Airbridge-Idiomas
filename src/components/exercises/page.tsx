"use client"
import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Exercises(props: Object) {
    // const { exercise } = props
    const exercises = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
    const router = useRouter()

    useEffect(() => {
        // httpRequest()
    }, [])

    const httpRequest = async () => {

    }

    return (
        <Box>
            <Typography>exercise</Typography>
            <Box
                sx={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2
                }}
            >
                <Typography>Basic 1</Typography>
                {
                    exercises.map((classroom, i) => (
                        <Button key={i} onClick={() => router.push('/exercise?language=en&module=1')}>Classroom {classroom}</Button>
                    ))
                }
            </Box>
        </Box>
    )
}
