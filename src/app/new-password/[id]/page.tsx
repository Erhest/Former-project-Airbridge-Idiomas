"use client"
import { Box, Button, IconButton, Snackbar, SnackbarCloseReason, TextField, Typography } from '@mui/material';
import { Fragment, useMemo, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import axiosInstance from '../../../../axios';

export default function NewPassword({ params }: { params: { id: string } }) {
    const id = params.id;
    const [open, setOpen] = useState(false);
    const [messageSnackbar, setMessageSnackbar] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const verifyPassword = useMemo(() => {
        if (password.length < 6)
            return false
        if (password != confirmPassword)
            return false
        return true
    }, [password, confirmPassword])


    const handleClose = (
        event: React.SyntheticEvent | Event,
        reason?: SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    };

    const updatePassword = async () => {
        try {
            const body = {
                _id: id,
                password: password
            }
            console.log(body)
            const response = await axiosInstance.put('/auth/update-password', body);
            setMessageSnackbar('Senha atualizada com sucesso')
            setOpen(true)
            setPassword("")
            setConfirmPassword("")
            return
        } catch (error) {
            setMessageSnackbar(`Error:${error}`)
            setOpen(true)
            return
        }
    }


    const action = (
        <Fragment>
            <Button color="secondary" size="small" onClick={handleClose}>
                UNDO
            </Button>
            <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={handleClose}
            >
                <CloseIcon fontSize="small" />
            </IconButton>
        </Fragment>
    );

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
                    minWidth: "40vw"
                }}
            >
                <Typography variant='h6' component='h1' color='primary'>
                    Redefinir senha
                </Typography>
                <TextField
                    type="password"
                    id="txtPassword"
                    label="Nova senha"
                    variant="outlined"
                    helperText={password.length < 6 ? "Sua senha precisa ter pelo menos 6 caracteres" : ""}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    fullWidth
                />
                <TextField
                    type="password"
                    id="txtPassword"
                    label="Confirme sua nova senha"
                    variant="outlined"
                    helperText={password != confirmPassword ? "As senhas devem ser idênticas." : ""}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    fullWidth
                />
                <Button disabled={!verifyPassword} onClick={updatePassword} >
                    Atualizar senha
                </Button>
            </Box>
            <Snackbar
                open={open}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                autoHideDuration={3000}
                onClose={handleClose}
                message={messageSnackbar}
                action={action}
            />
        </Box>
    )
}
