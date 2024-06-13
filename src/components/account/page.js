import React, { useContext, useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import Google from '../google/page';
import axiosInstance from '../../../axios';
import { UserContext } from '@/contexts/UserProvider';

const Login = () => {
    const { loginUser } = useContext(UserContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [error, setError] = useState('');

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleLogin = () => {
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.');
            return;
        }
        if (!validateEmail(email)) {
            setError('Por favor, insira um e-mail válido.');
            return;
        }
        console.log('Fazendo login com:', email, password);
        // Login logic here
        if (email === 'admin@admin.com' && password === 'admin123') {
            console.log('Login de admin bem-sucedido');
            // Mock admin login
            loginUser({ email: 'admin@admin.com', role: 'admin' }, 'mockToken');
        } else {
            console.log('Credenciais inválidas');
            setError('E-mail ou senha inválidos.');
        }
    };

    const handleRegister = () => {
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.');
            return;
        }
        if (!validateEmail(email)) {
            setError('Por favor, insira um e-mail válido.');
            return;
        }
        if (password.length < 6) {
            setError('A senha deve ter no mínimo 6 caracteres.');
            return;
        }
        console.log('Registrando usuário com:', email, password);
        // Register logic here
    }

    const handleGoogle = (data) => {
        if (isLogin) {
            handleLoginWithGoogle(data);
        } else {
            handleRegisterWithGoogle(data);
        }
    };

    const handleRegisterWithGoogle = async (data) => {
        const body = {
            name: data.name,
            avatar: data.picture,
            username: data.given_name,
            email: data.email,
            emailVerified: data.email_verified,
            passwordGoogle: data.aud
        };
        console.log(body);
        const response = await axiosInstance.post(`/auth/register`, body);
        console.log(response);
    };

    const handleLoginWithGoogle = async (data) => {
        const body = {
            username: data.email,
            password: data.aud
        };
        const response = await axiosInstance.post(`/auth`, body);
        loginUser(response.data.user, response.data.token);
    };

    const handleForgotPassword = () => {
        if (!email) {
            setError('Por favor, preencha o campo de e-mail.');
            return;
        }
        console.log('Enviando e-mail de recuperação para:', email);
        setIsForgotPassword(false);
        setIsLogin(true);
    };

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