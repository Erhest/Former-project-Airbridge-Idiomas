// login.js
import React, { useContext, useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import Google from '../google/page';
import axiosInstance from '../../../axios';
import Service from '@/services/Service';
import { UserContext } from '@/contexts/UserProvider'
import Cookies from 'js-cookie';

const Login = () => {
    const services = Service
    const { loginUser } = useContext(UserContext)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [isLogin, setIsLogin] = useState(true)
    const [isForgotPassword, setIsForgotPassword] = useState(false)
    const [error, setError] = useState('')

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase())
    }

    const handleLogin = async () => {
        setError('')

        if (!email || !password) {
            setError('Por favor, preencha todos os campos.')
            return
        }
        if (!validateEmail(email)) {
            setError('Por favor, insira um e-mail válido.')
            return
        }
        // if (email === 'admin@admin.com' && password === 'admin123') {
        //     const adminUser = {
        //         _id: 'admin-id',
        //         email: 'admin@admin.com',
        //         name: 'Admin User',
        //         role: 'admin',
        //     }
        //     loginUser(adminUser, 'admin-token')
        //     return
        // }
        try {
            const body = {
                username: email,
                password: password
            };
            const response = await axiosInstance.post('/auth/login', body)
            loginUser(response.data.user, response.data.token);
        } catch (error) {
            console.error(error);
            setError('E-mail ou senha inválidos.')
        }
    }

    const handleRegister = async () => {
        setError('');

        if (!email || !password || !confirmPassword) {
            setError('Por favor, preencha todos os campos.')
            return;
        }
        if (password !== confirmPassword) {
            setError('Senhas devem ser iguais.')
            return;
        }
        if (!validateEmail(email)) {
            setError('Por favor, insira um e-mail válido.')
            return;
        }
        if (password.length < 6) {
            setError('A senha deve ter no mínimo 6 caracteres.')
            return;
        }

        const hash = services.generateHashDeCaracteres();
        try {
            const body = {
                name: `${email.split("@")[0]}-${hash}`,
                username: `${email.split("@")[0]}-${hash}`,
                email,
                password,
            };
            const response = await axiosInstance.post('/auth/register', body);
            loginUser(response.data.user, response.data.token);
        } catch (error) {
            console.error(error);
            setError('Erro ao registrar usuário.');
        }
    }

    const handleGoogle = (data) => {
        if (isLogin) {
            handleLoginWithGoogle(data);
        } else {
            handleRegisterWithGoogle(data);
        }
    }

    const handleRegisterWithGoogle = async (data) => {
        const body = {
            name: data.name,
            avatar: data.picture,
            username: data.given_name,
            email: data.email,
            emailVerified: data.email_verified,
            passwordGoogle: data.aud,
        }
        try {
            const response = await axiosInstance.post('/auth/register', body);
            loginUser(response.data.user, response.data.token)
        } catch (error) {
            console.error(error);
            setError('Erro ao registrar com Google.')
        }
    }

    const handleLoginWithGoogle = async (data) => {
        const body = {
            username: data.email,
            password: data.aud,
        }
        try {
            const response = await axiosInstance.post('/auth/login', body)
            loginUser(response.data.user, response.data.token)
        } catch (error) {
            console.error(error);
            setError('Erro ao fazer login com Google.')
        }
    }

    const handleForgotPassword = async () => {
        setError('')
        if (!email) {
            setError('Por favor, preencha o campo de e-mail.')
            return;
        }
        try {
            const response = await axiosInstance.get(`/auth/forgot-password/${email}`)
            // console.log('Enviando e-mail de recuperação para:', email)
            // setIsForgotPassword(false);
            // setIsLogin(true);
        } catch (error) {
            console.error(error);
            setError('Erro ao recuperar senha.')
        }
    }

    return (
        // <Box
        //     sx={{
        //         width: '100vw',
        //         height: '100vh',
        //         display: 'flex',
        //         justifyContent: 'center',
        //         alignItems: 'center',
        //         backgroundColor: '#003974',
        //     }}
        // >
        //     <Box
        //         sx={{
        //             mx: 'auto',
        //             mt: 4,
        //             p: 2,
        //             border: '1px solid #ccc',
        //             borderRadius: 4,
        //             backgroundColor: '#fff',
        //             color: '#003974',
        //         }}
        //     >
        //         {!isForgotPassword ? (
        //             <>
        //                 <Typography variant="h5" gutterBottom textAlign="center">
        //                     {isLogin ? 'Entrar' : 'Registrar'}
        //                 </Typography>
        //                 <Box
        //                     sx={{
        //                         display: "flex",
        //                         justifyContent: "center",
        //                         alignItems: "center",
        //                         flexDirection: "column",
        //                         margin: 5,
        //                         textAlign: "center"
        //                     }}
        //                 >
        //                     <Google handleGoogle={handleGoogle} />
        //                 </Box>
        //                 <Typography variant="body1" align="center">
        //                     {isLogin ? 'ou entre com seu e-mail' : 'ou registre-se com seu e-mail'}
        //                 </Typography>
        //                 <TextField
        //                     label="E-mail"
        //                     variant="outlined"
        //                     fullWidth
        //                     margin="normal"
        //                     value={email}
        //                     onChange={(e) => setEmail(e.target.value.trim())}
        //                 />
        //                 <TextField
        //                     label="Senha"
        //                     variant="outlined"
        //                     fullWidth
        //                     margin="normal"
        //                     type="password"
        //                     value={password}
        //                     onChange={(e) => setPassword(e.target.value.trim())}
        //                 />
        //                 {!isLogin && (
        //                     <TextField
        //                         label="Confirme a senha"
        //                         variant="outlined"
        //                         fullWidth
        //                         margin="normal"
        //                         type="password"
        //                         value={confirmPassword}
        //                         onChange={(e) => setConfirmPassword(e.target.value.trim())}
        //                     />
        //                 )}
        //                 <Button
        //                     variant="contained"
        //                     sx={{
        //                         backgroundColor: '#005CBA',
        //                         '&:hover': { backgroundColor: '#003974' },
        //                         color: '#fff',
        //                         mt: 2,
        //                     }}
        //                     fullWidth
        //                     onClick={isLogin ? handleLogin : handleRegister}
        //                 >
        //                     {isLogin ? 'Entrar' : 'Registrar'}
        //                 </Button>
        //                 {isLogin && (
        //                     <Typography variant="body2" align="center" mt={2}>
        //                         <Button onClick={() => setIsForgotPassword(true)} sx={{ color: '#005CBA' }}>
        //                             Esqueceu a senha?
        //                         </Button>
        //                     </Typography>
        //                 )}
        //                 {error && (
        //                     <Typography variant="body2" color="error" mt={2} align="center">
        //                         {error}
        //                     </Typography>
        //                 )}
        //                 <Typography variant="body2" align="center" mt={2}>
        //                     {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}{' '}
        //                     <Button onClick={() => setIsLogin(!isLogin)} sx={{ color: '#005CBA' }}>
        //                         {isLogin ? 'Cadastre-se' : 'Faça login'}
        //                     </Button>
        //                 </Typography>
        //             </>
        //         ) : (
        //             <>
        //                 <Typography variant="h5" gutterBottom>
        //                     Recuperar Senha
        //                 </Typography>
        //                 <TextField
        //                     label="E-mail"
        //                     variant="outlined"
        //                     fullWidth
        //                     margin="normal"
        //                     value={email}
        //                     onChange={(e) => setEmail(e.target.value)}
        //                 />
        //                 <Button
        //                     variant="contained"
        //                     sx={{
        //                         backgroundColor: '#005CBA',
        //                         '&:hover': { backgroundColor: '#003974' },
        //                         color: '#fff',
        //                         mt: 2,
        //                     }}
        //                     fullWidth
        //                     onClick={handleForgotPassword}
        //                 >
        //                     Enviar E-mail de Recuperação
        //                 </Button>
        //                 {error && (
        //                     <Typography variant="body2" color="error" mt={2} align="center">
        //                         {error}
        //                     </Typography>
        //                 )}
        //                 <Typography variant="body2" align="center" mt={2}>
        //                     <Button onClick={() => setIsForgotPassword(false)} sx={{ color: '#005CBA' }}>
        //                         Voltar ao Login
        //                     </Button>
        //                 </Typography>
        //             </>
        //         )}
        //     </Box>
        // </Box>
        <Box>
            <Typography>Aqui Kenji</Typography>
            <Typography>Component Account</Typography>
            <Typography>Utilizar o form com Submit e os inputs com required</Typography>
            <Typography>Inserir botão do google no cadastro</Typography>
            <Typography>Inserir checkbox de confirmação (required tbm)</Typography>
            <Typography>Usar e.preventDefault() nas funções que forem usadas no submit</Typography>
            <Typography>No botão portal do aluno enviar pra pagina /login se não estiver conectado</Typography> 
            <Typography>utilizar a função handleRegister e handleRegisterGoogle</Typography> 
        </Box>
    )
}

export default Login