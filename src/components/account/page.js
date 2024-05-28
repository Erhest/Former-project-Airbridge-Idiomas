import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import Google from '../google/page'
const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLogin, setIsLogin] = useState(true) // Para alternar entre tela de login e tela de cadastro
    const [error, setError] = useState('')

    const handleLogin = () => {
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.');
            return
        }
        console.log('Fazendo login com:', email, password)
    }

    const handleRegister = () => {
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.');
            return
        }
        console.log('Registrando usuário com:', email, password)
    }

    return (
        <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 2, border: '1px solid #ccc', borderRadius: 4 }}>
            <Typography variant="h5" gutterBottom>{isLogin ? 'Login' : 'Cadastro'}</Typography>
            <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                <Google />
            </Box>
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
            {error && <Typography variant="body2" color="error" mt={2} align="center">{error}</Typography>}
            <Typography variant="body2" align="center" mt={2}>
                {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}{' '}
                <Button onClick={() => setIsLogin(!isLogin)}>{isLogin ? 'Cadastre-se' : 'Faça login'}</Button>
            </Typography>
        </Box>
    )
}

export default Login