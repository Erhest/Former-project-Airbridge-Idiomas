"use client"
import { Box, Button, Grid, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Exercises(props: Object) {
    // const { exercise } = props
    const exercises = [1, 2, 3, 4, 5, 6, 7, 8, 9]
    const router = useRouter()

    useEffect(() => {
        // httpRequest()
    }, [])

    const httpRequest = async () => {

    }

    return (
        <Box
            sx={{
                display: 'flex', width: '100vw', minHeight: '90vh', justifyContent: 'center', alignItems: 'center'
            }}
        >
            <Box
                sx={{
                   display: 'grid',  gridTemplateColumns: 'repeat(3, 1fr)', gap: 4
                }}
            >
                {
                    exercises.map((classroom, i) => (
                        <Button
                            variant="contained"
                            sx={{
                                width: '1auto',
                                padding: '20px',
                                textAlign: 'center',
                                bgcolor: '#42ACFF',
                                color: '#fff',
                                borderRadius: '8px',
                                '&:hover': { bgcolor: '#03C8FF' }
                            }}
                            onClick={() => router.push('/exercise?language=en&module=1')}
                        >
                            Classroom {classroom}
                        </Button>
                    ))}
            </Box>
        </Box>
    )
}
