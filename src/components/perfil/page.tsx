"use client"
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Account from "../account/page";

export default function Perfil(props: Object) {
    // const { Perfil } = props
    useEffect(() => {
        httpRequest()

    }, [])

    const httpRequest = async () => {

    }
    
    return (
        <Box>
            <Typography>Login</Typography>
            <Account />
        </Box>
    );
}
