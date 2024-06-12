import React, { useContext, useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import Google from '../google/page'
import axiosInstance from '../../../axios'
import { UserContext } from '@/contexts/UserProvider'
import Service from '@/services/Service'

const Login = () => {
    const services = Service
    const { loginUser } = useContext(UserContext)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [ConfirmPassword, setConfirmPassword] = useState('')
    const [isLogin, setIsLogin] = useState(true)
    const [isForgotPassword, setIsForgotPassword] = useState(false)
    const [error, setError] = useState('')

    const handleLogin = async () => {
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.')
            return
        }
        try {
            const body = {
                username: email,
                password: password
            }
            const response = await axiosInstance.post(`/auth`, body)
            loginUser(response.data.user, response.data.token)
        } catch (error) {
            console.log(error)
        }
    }

    const handleRegister = async () => {
        if (!email || !password || !ConfirmPassword) {
            setError('Por favor, preencha todos os campos.')
            return
        } else if (password != ConfirmPassword) {
            setError('Senhas devem ser iguais')
            return
        }
        const hash = services.generateHashDeCaracteres()
        try {
            const body = {
                name: `${email.split("@")[0]}-${hash}`,
                username: `${email.split("@")[0]}-${hash}`,
                email: email,
                password: password
            }
            console.log(body)
            const response = await axiosInstance.post(`/auth/register`, body)
            console.log(response)
        } catch (error) {
            console.log(error)
        }
    }

    const handleGoogle = (data) => {
        if (isLogin) {
            handleLoginWithGoogle(data)
        } else {
            handleRegisterWithGoogle(data)
        }
    }

    const handleRegisterWithGoogle = async (data) => {
        const body = {
            name: data.name,
            avatar: data.picture,
            username: data.given_name,
            email: data.email,
            emailVerified: data.email_verified,
            passwordGoogle: data.aud
        }
        console.log(body)
        try {
            const response = await axiosInstance.post(`/auth/register`, body)
            console.log(response)

        } catch (error) {
            console.log(error)
        }
    }

    const handleLoginWithGoogle = async (data) => {
        const body = {
            username: data.email,
            password: data.aud
        }
        try {
            const response = await axiosInstance.post(`/auth`, body)
            loginUser(response.data.user, response.data.token)
        } catch (error) {
            console.log(error)
        }
    }

    const handleForgotPassword = () => {
        if (!email) {
            setError('Por favor, preencha o campo de e-mail.')
            return
        }
        console.log('Enviando e-mail de recuperação para:', email)
        setIsForgotPassword(false)
        setIsLogin(true)
    }

    return (
        <Box
            sx={{
                width: '100vw', height: '100vh',
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                backgroundColor: '#003974'
            }}
        >
            <Box sx={{ mx: 'auto', mt: 4, p: 2, border: '1px solid #ccc', borderRadius: 4, backgroundColor: '#fff', color: '#003974' }}>
                {!isForgotPassword ? (
                    <>
                        <Typography variant="h5" gutterBottom>
                            {isLogin ? 'Login' : 'Cadastro'}
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 2 }}>
                            <Google google={handleGoogle} />
                        </Box>
                        <Typography variant="body2" align="center" mt={2}>
                            Ou
                        </Typography>

                        <TextField
                            label="E-mail"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={email}
                            onChange={(e) => setEmail(e.target.value.trim())}
                        />
                        <TextField
                            label="Senha"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value.trim())}
                        />
                        {
                            !isLogin &&
                            <TextField
                                label="Confirme a senha"
                                variant="outlined"
                                fullWidth
                                margin="normal"
                                type="password"
                                value={ConfirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value.trim())}
                            />
                        }

                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: '#005CBA',
                                '&:hover': { backgroundColor: '#003974' },
                                color: '#fff',
                                mt: 2
                            }}
                            fullWidth
                            onClick={isLogin ? handleLogin : handleRegister}
                        >
                            {isLogin ? 'Entrar' : 'Registrar'}
                        </Button>
                        {isLogin && (
                            <Typography variant="body2" align="center" mt={2}>
                                <Button onClick={() => setIsForgotPassword(true)} sx={{ color: '#005CBA' }}>Esqueceu a senha?</Button>
                            </Typography>
                        )}
                        {error && (
                            <Typography variant="body2" color="error" mt={2} align="center">
                                {error}
                            </Typography>
                        )}
                        <Typography variant="body2" align="center" mt={2}>
                            {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}{' '}
                            <Button onClick={() => setIsLogin(!isLogin)} sx={{ color: '#005CBA' }}>{isLogin ? 'Cadastre-se' : 'Faça login'}</Button>
                        </Typography>
                    </>
                ) : (
                    <>
                        <Typography variant="h5" gutterBottom>
                            Recuperar Senha
                        </Typography>
                        <TextField
                            label="E-mail"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: '#005CBA',
                                '&:hover': { backgroundColor: '#003974' },
                                color: '#fff',
                                mt: 2
                            }}
                            fullWidth
                            onClick={handleForgotPassword}
                        >
                            Enviar E-mail de Recuperação
                        </Button>
                        {error && (
                            <Typography variant="body2" color="error" mt={2} align="center">
                                {error}
                            </Typography>
                        )}
                        <Typography variant="body2" align="center" mt={2}>
                            <Button onClick={() => setIsForgotPassword(false)} sx={{ color: '#005CBA' }}>Voltar ao Login</Button>
                        </Typography>
                    </>
                )}
            </Box>
        </Box>
    )
}

export default Login