"use client"
import { Avatar, Box, Button, IconButton, Snackbar, SnackbarCloseReason, TextField, Typography } from "@mui/material";
import { Fragment, useContext, useEffect, useMemo, useState } from "react";
import CloseIcon from '@mui/icons-material/Close';
import { UserContext } from "@/contexts/UserProvider";
import axiosInstance from "../../../axios";

export default function Perfil(props: Object) {
    const { user } = useContext(UserContext)
    const [profile, setProfile] = useState(user)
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

    const handleClick = () => {
        setOpen(true);
    };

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
                _id: user?._id,
                password: password
            }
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

    function validarCPF(strCPF: String) {
        var Soma;
        var Resto;
        Soma = 0;
        if (strCPF == "00000000000") return false;

        for (let i = 1; i <= 9; i++) Soma = Soma + parseInt(strCPF.substring(i - 1, i)) * (11 - i);
        Resto = (Soma * 10) % 11;

        if ((Resto == 10) || (Resto == 11)) Resto = 0;
        if (Resto != parseInt(strCPF.substring(9, 10))) return false;

        Soma = 0;
        for (let i = 1; i <= 10; i++) Soma = Soma + parseInt(strCPF.substring(i - 1, i)) * (12 - i);
        Resto = (Soma * 10) % 11;

        if ((Resto == 10) || (Resto == 11)) Resto = 0;
        if (Resto != parseInt(strCPF.substring(10, 11))) return false;
        return true;
    }

    const handleUpdateUser = () => {
        if (!profile?.name) {
            setMessageSnackbar('Preencha o campo de nome')
            setOpen(true)
            return
        }
        if (!profile?.username) {
            setMessageSnackbar('Preencha o campo de username')
            setOpen(true)
            return
        }
        if (!profile?.email) {
            setMessageSnackbar('Preencha o campo de e-mail')
            setOpen(true)
            return
        }
        if (profile?.phone.length != 11) {
            setMessageSnackbar('Preencha o campo de Contato corretamente')
            setOpen(true)
            return
        }
        if (!profile?.cpf) {
            setMessageSnackbar('Preencha o campo de CPF')
            setOpen(true)
            return
        }
        if (!validarCPF(profile?.cpf)) {
            setMessageSnackbar('Preencha o campo de CPF corretamente')
            setOpen(true)
            return
        }
        if (!profile?.birthday) {
            setMessageSnackbar('Preencha o campo de data')
            setOpen(true)
            return
        }
        httpRequest()

    }

    const httpRequest = async () => {
        try {
            const response = await axiosInstance.put('/user/update-user', profile);
            setMessageSnackbar('Perfil atualizado com sucesso')
            setOpen(true)
            return
        } catch (error) {
            setMessageSnackbar(`Error:${error}`)
            setOpen(true)
            return
        }
    }

    const handleVerifyEmail = async () => {
        try {
            const response = await axiosInstance.get(`/auth//verify-email/${user?._id}`);
            setMessageSnackbar('E-mail enviado, verifique seu e-mail.')
            setOpen(true)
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
                    padding: 10,
                    borderRadius: 2
                }}
            >
                <Avatar alt="Remy Sharp" src={profile?.avatar} />
                <TextField
                    id="txtName"
                    label="Name"
                    variant="outlined"
                    value={profile?.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    fullWidth
                />
                <TextField
                    id="txtUsername"
                    label="Username"
                    variant="outlined"
                    value={profile?.username}
                    onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                    fullWidth
                />
                <TextField
                    id="txtEmail"
                    label="E-mail"
                    variant="outlined"
                    value={profile?.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    helperText={profile?.emailVerified ? "E-mail verificado com sucesso." : "Verifique seu e-mail."}
                    disabled
                    fullWidth
                />
                <TextField
                    type="tel"
                    id="txtPhone"
                    label="Phone"
                    variant="outlined"
                    value={profile?.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    helperText={profile?.phoneVerified ? "Celular verificado com sucesso." : "Verifique seu celular."}
                    fullWidth
                />
                <TextField
                    type="number"
                    id="txtCPF"
                    label="CPF"
                    variant="outlined"
                    value={profile?.cpf}
                    onChange={(e) => setProfile({ ...profile, cpf: e.target.value })}
                    helperText={"Apenas números"}
                    fullWidth
                />
                <TextField
                    type="date"
                    id="txtBirthday"
                    label="Data de nascimento"
                    variant="outlined"
                    value={profile?.birthday?.slice(0, 10)}
                    onChange={(e) => setProfile({ ...profile, birthday: e.target.value })}
                    fullWidth
                />
                <Button disabled={user == profile} onClick={handleUpdateUser}>
                    Atualizar dados
                </Button>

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

                <Button disabled={!verifyPassword} onClick={updatePassword}>
                    Atualizar senha
                </Button>
                <Box>
                    <Button onClick={handleVerifyEmail}>
                        Verificar e-mail
                    </Button>
                    <Button disabled>
                        Verificar celular
                    </Button>
                </Box>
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
    );
}
