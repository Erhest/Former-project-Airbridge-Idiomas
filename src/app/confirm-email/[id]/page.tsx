"use client"
import { Box, Button, CircularProgress, IconButton, Snackbar, SnackbarCloseReason, TextField, Typography } from '@mui/material';
import { Fragment, useEffect, useMemo, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import axiosInstance from '../../../../axios';

export default function NewPassword({ params }: { params: { id: string } }) {
    const id = params.id;
    const [loading, setLoading] = useState(true)
    const [confirm, setConfirm] = useState(false)

    useEffect(() => {
        confirmEmail()

        return () => {

        }
    }, [])


    const confirmEmail = async () => {
        try {
            const response = await axiosInstance.get(`/auth/confirm-email/${id}`);
            setConfirm(true)
            setLoading(false)
            return
        } catch (error) {
            setLoading(false)
            setConfirm(false)
            return
        }
    }

    return (
        <Box
            sx={{
                display: "flex",
                width: "100vw",
                minHeight: "90vh",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    gap: 5,
                    bgcolor: "white",
                    margin: 5,
                    padding: 5,
                    borderRadius: 2,
                    minWidth: "40vw",
                    textAlign: "center"
                }}
            >
                {
                    loading
                        ?
                        <CircularProgress />
                        :
                        confirm
                            ?
                            <Typography variant='h6' component='h1' color='primary' textAlign="center">
                                E-mail confirmado com sucesso!
                            </Typography>
                            :
                            <Typography variant='h6' component='h1' color='primary' textAlign="center">
                                Erro entre em contato com a equipe
                            </Typography>
                }

            </Box>
        </Box>
    )
}
