import React, { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import { GoogleLogin } from '@react-oauth/google'
import jwtDecode from 'jwt-decode'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLogin, setIsLogin] = useState(true) 
    const [isForgotPassword, setIsForgotPassword] = useState(false)
    const [error, setError] = useState('')

    const handleLogin = () => {
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.')
            return
        }
        console.log('Fazendo login com:', email, password)
    }

    const handleRegister = () => {
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.')
            return
        }
        console.log('Registrando usuário com:', email, password)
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
        <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 2, border: '1px solid #ccc', borderRadius: 4 }}>
            {!isForgotPassword ? (
                <>
                    <Typography variant="h5" gutterBottom>
                        {isLogin ? 'Login' : 'Cadastro'}
                    </Typography>
                    <TextField
                        label="E-mail"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <TextField
                        label="Senha"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={isLogin ? handleLogin : handleRegister}
                    >
                        {isLogin ? 'Entrar' : 'Registrar'}
                    </Button>
                    {isLogin && (
                        <Typography variant="body2" align="center" mt={2}>
                            <Button onClick={() => setIsForgotPassword(true)}>Esqueceu a senha?</Button>
                        </Typography>
                    )}
                    {error && (
                        <Typography variant="body2" color="error" mt={2} align="center">
                            {error}
                        </Typography>
                    )}
                    <Typography variant="body2" align="center" mt={2}>
                        {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}{' '}
                        <Button onClick={() => setIsLogin(!isLogin)}>{isLogin ? 'Cadastre-se' : 'Faça login'}</Button>
                    </Typography>
                    <Typography variant="body2" align="center" mt={2}>
                        Ou
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 2 }}>
                        <GoogleLogin
                            onSuccess={credentialResponse => {
                                const decode = jwtDecode(credentialResponse.credential)
                                console.log(decode)
                            }}
                            onError={() => {
                                console.log('Login Failed')
                            }}
                            useOneTap
                        />
                    </Box>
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
                        color="primary"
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
                        <Button onClick={() => setIsForgotPassword(false)}>Voltar ao Login</Button>
                    </Typography>
                </>
            )}
        </Box>
    )
}

export default Login