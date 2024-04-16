"use client"
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

export default function Perfil(props: Object) {
    // const { Perfil } = props
    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }
    
    return (
        <Box>
            <Typography>Perfil</Typography>
        </Box>
    );
}
