"use client"
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

export default function Challenge(props: Object) {
    // const { challenge } = props
    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }
    
    return (
        <Box>
            <Typography>challenge</Typography>
        </Box>
    );
}
