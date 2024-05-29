"use client"
import { Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";

export default function Login(props: Object) {

    return (
        <Box>
            <Typography>Login</Typography>
            <Button>Logar</Button>
            <Typography>Na pagina principal (app/page.tsx) trocar o user para true, para exibir a página principal</Typography>
        </Box>
    );
}
