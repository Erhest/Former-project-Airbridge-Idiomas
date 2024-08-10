import React, { useEffect, useState } from "react"
import { Avatar, Box, Button, Grid, Typography, CircularProgress } from "@mui/material"
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import Classroom from "./classroom"
import axiosInstance from "../../../axios"

const Course = () => {
    const idCourse = '667410f8a557fa2dad807aef'
    const [course, setCourse] = useState<Object | null>({})
    const [modules, setModules] = useState<[] | null>([])
    const [level, setLevel] = useState<Object | null>(null)
    const [lastLevel, setLastLevel] = useState<number | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        httpRequest()
    }, [])

    const handleGoBack = () => {
        setLevel(null)
    }

    const handleClick = (module) => {
        setLevel(modules[module])
    }

    function compareModules(a, b) {
        const levels = ['b', 'inter', 'adv']; // Ordena por nível
        const levelIndexA = levels.indexOf(a.module[0]);
        const levelIndexB = levels.indexOf(b.module[0]);
      
        // Inverte os sinais de comparação para ordem decrescente
        if (levelIndexA > levelIndexB) {
          return -1;
        } else if (levelIndexA < levelIndexB) {
          return 1;
        } else {
          // Se os níveis forem iguais, ordena por ordem numérica (crescente)
          return parseInt(a.module.slice(1)) - parseInt(b.module.slice(1));
        }
      }

    const httpRequest = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await axiosInstance.get(`/course/list-course/${idCourse}`)
            if (!response) {
                throw new Error(`Failed to fetch last level. Status: ${response.status}`)
            }
            console.log(response.data)
            setCourse(response.data?.course)
            let module =  response.data?.modules
            module.sort(compareModules);
            setModules(module)
        } catch (error) {
            console.error("Failed to fetch last level:", error)
            setError(`Failed to fetch last level: ${error?.message}`)
        } finally {
            setLoading(false)
        }
    }
 
    const getVideoCount = (name) => {
        const mod = modules.filter((mod) => mod.modulo == name)[0]
        if (!mod)
            return 0
        return mod.classrooms.length
    }
    
    const getModuleClassroom = (name) => {
        const mod = modules.filter((mod) => mod.modulo == name)[0]
        if (!mod)
            return {}
        return mod
    }

    if (level !== null) {
        return <Classroom classroom={level} goBack={handleGoBack} />
    }

    if (loading) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100vh',
                }}
            >
                <CircularProgress />
            </Box>
        )
    }
    
    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: '1280px',
                margin: 'auto',
                paddingBottom: '100px',
                paddingX: { xs: '16px', sm: '24px', md: '32px' },
                boxSizing: 'border-box',
                overflow: 'hidden'
            }}
        >
            <Typography variant="h3" marginY={2}>
                {course.name}
            </Typography>
            <Typography variant="h6" marginY={2}>
                Carga horária: {course.workload} h
            </Typography>
            <Typography variant="body1" marginY={2}>
                {course.description}
            </Typography>
            <Grid container spacing={2} sx={{ marginTop: '24px' }}>
                {
                    modules?.length > 0 &&
                    modules?.map((module, index) => (
                        module?.classrooms.length > 0 &&
                            <Grid item xs={12} sm={6} md={4} key={index}>
                                <Button
                                    onClick={() => handleClick(index)}
                                    variant="outlined"
                                    color={index < 3 ? "secondary" : index < 6 ? "primary": "success"}
                                    fullWidth
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        padding: '20px',
                                        textTransform: 'none'
                                    }}
                                >
                                    <Avatar sx={{ bgcolor: index < 3 ? "secondary.main" : index < 6 ? "primary.main": "success.main", mb: 1 }}>
                                        <PlayArrowIcon />
                                    </Avatar>
                                    <Typography variant="h6">{module?.module.toUpperCase()}</Typography>
                                    <Typography variant="body2">{module?.classrooms.length} aulas</Typography>
                                </Button>   
                            </Grid>
                    ))
                }
            </Grid>
        </Box>
    )
}

export default Course