"use client"
import { Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Challenge(props: Object) {
    // const { challenge } = props
    const router = useRouter()
    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }

    return (
        <Box>
            <Button onClick={() => router.push('/challenge/?lang=en')}>Daily challenge</Button>
        </Box>
    )
}
