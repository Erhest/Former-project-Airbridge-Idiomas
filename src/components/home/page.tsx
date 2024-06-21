"use client"
import { Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import axiosInstance from "../../../axios";

export default function Home() {
    const [courses, setCourses] = useState([])

    const handleCreateCourseEnglish = async () => {
        const body = {
            name: 'Inglês',
            description: 'Curso completo do básico ao avançado de inglês.',
            avatar: '',
            modules: [
                { code: 'B1', name: 'Básico 1', description: 'tal coisa' },
                { code: 'B2', name: 'Básico 2', description: 'tal coisa' },
                { code: 'B3', name: 'Básico 3', description: 'tal coisa' },
                { code: 'I1', name: 'Intermediário 1', description: 'tal coisa' },
                { code: 'I2', name: 'Intermediário 2', description: 'tal coisa' },
                { code: 'I3', name: 'Intermediário 3', description: 'tal coisa' },
                { code: 'A1', name: 'Avançado 1', description: 'tal coisa' },
                { code: 'A2', name: 'Avançado 2', description: 'tal coisa' },
                { code: 'A3', name: 'Avançado 3', description: 'tal coisa' },
            ],
            workload: 800,
            price: [
                { code: 1, name: 'Plataforma', value: 150 },
                { code: 2, name: 'Aula Particular', value: 100 },
                { code: 3, name: 'Aula Particular + Plataforma', value: 200 },
            ],
            status: true,
        }
        try {
            const response = await axiosInstance.post(`/admin/create-course`, body)
            console.log(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    const handleCreateExercise = async () => {
        const body = {
            course: '667410f8a557fa2dad807aef',
            question: ['Blue'],
            response: ['azul'],
            optionsButton: ['Verde', 'Azul', 'Amarelo', 'Vermelho', 'Violeta'],
            image: 'nomedaimage.webp',
            audio: 'nomedoaudio.mp3',
            character: 'Kenji',
            module: 'B1',
            theme: 'substantive',
            test: false, // questões muito faceis não vao para a prova
        }
        try {
            const response = await axiosInstance.post(`/admin/create-exercise`, body)
            console.log(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    const handleCreateChallenge = async () => {
        const body = {
            visibleIn: new Date(), // Qual dia do challenge (inserir uma data)
            question: ['Identify all the items in the image, can you?'],
            response: ['Chair', 'table', 'bed', 'couch'],
            image: ['nomedaimage.webp'],
            video: ['nomedovideo.mp4'],
            audio: ['nomedoaudio.mp3'],
            character: 'Kenji',
            points: 50, // pontuação do exercicio
            timer: 60, // tempo pra finalizar ( 1 min)
        }
        try {
            const response = await axiosInstance.post(`/admin/create-challenge`, body)
            console.log(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getCourses()
        return () => {

        }
    }, [])

    const getCourses = async () => {
        const response = await axiosInstance.get('/course')
        console.log(response.data)
        setCourses(response.data)
    }
    return (
        <Box>
            <Typography>Home</Typography>
            <Button>Aula Ao vivo</Button>
            <Button>Agendar aula</Button>
            <Box>
                <Typography>Meu desempenho</Typography>
                <Typography>Gráfico</Typography>
            </Box>
            <Button onClick={handleCreateCourseEnglish} disabled>Criar curso de ingles</Button>
            <Button onClick={handleCreateChallenge} disabled>Criar challenge de ingles</Button>
            <Button onClick={handleCreateExercise} disabled>Criar exercicio de ingles</Button>
            {
                courses?.map((item) => (
                    <Box key={item._id}>
                        <Typography>{item.name}</Typography>
                        <Typography>{item.description}</Typography>
                        <Typography>Carga horária: {item.workload} horas</Typography>
                        <Typography>Mudulos</Typography>
                        {
                            item?.modules?.map((module) => (
                                <Typography key={module?.code}> - {module.name}</Typography>
                            ))
                        }
                        <Typography>Pacotes</Typography>
                        {
                            item?.price?.map((price) => (
                                <Typography key={price?.code}> - {price.name} <br />R$ {price.value}</Typography>
                            ))
                        }
                    </Box>
                ))
            }
        </Box>
    )
}
