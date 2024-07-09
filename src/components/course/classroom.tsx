import React, { useState, useEffect } from "react"
import { Box, Button, Typography, Grid } from "@mui/material"
import Videos from "./videos"
import { useRouter } from "next/navigation";

interface ClassroomProps {
    classroom: Object,
    goBack: () => void
}

const levels = [
    "Basic 1", "Basic 2", "Basic 3",
    "Intermediate 1", "Intermediate 2", "Intermediate 3",
    "Advanced 1", "Advanced 2", "Advanced 3"
]

const Classroom: React.FC<ClassroomProps> = ({ classroom, goBack }) => {
    const route = useRouter()
    const [lastLevel, setLastLevel] = useState<number | null>(null)
    const [selectedVideo, setSelectedVideo] = useState<number | null>(null)

    useEffect(() => {
        // httpRequest()
    }, [])

    const httpRequest = async () => {
        try {
            const response = await fetch('/api/last-level')
            const data = await response.json()
            setLastLevel(data.lastLevel)
        } catch (error) {
            console.error("Failed to fetch last level:", error)
        }
    }

    const handleClassSelect = (index: number) => {
        // setSelectedVideo(index)
        console.log(classroom, lastLevel, index)
        return route.push(`/classroom?course=en&level=${classroom.module}&classs=${index}`)
    }

    // const levelName = levels[classroom.level - 1] // Ajuste para exibir o nome correto do nível
    console.log(classroom)
    return (
            <Box
                sx={{
                    padding: '16px',
                    bgcolor: '#003974',
                    color: '#fff',
                    minHeight: '100vh',
                    boxSizing: 'border-box'
                }}
            >

                <Typography variant="h5" sx={{ mb: 2 }}>{classroom?.module}</Typography>
                <Box    
                    sx={{
                        width: '80%', margin: 'auto', padding: 2,
                        display: 'flex', justifyContent: 'space-around', alignItems: 'center'
                    }}
                >
                    <Button variant="contained" sx={{ bgcolor: '#005CBA', '&:hover': { bgcolor: '#003974' } }}>Download PDF</Button>
                    <Button variant="contained" color="primary" sx={{ bgcolor: '#005CBA', '&:hover': { bgcolor: '#003974' } }}>Test</Button>
                    <Button variant="contained" color="secondary" sx={{ bgcolor: '#005CBA', '&:hover': { bgcolor: '#003974' } }}>Agende aula particular</Button>
                    
                </Box>

                <Grid container spacing={2}>
                    {classroom?.classrooms.map((cr, index) => (
                        <Grid item xs={4} sm={2} key={index}>
                            <Button
                                variant="contained"
                                sx={{
                                    width: '100%',
                                    padding: '20px',
                                    textAlign: 'center',
                                    bgcolor: '#42ACFF',
                                    color: '#fff',
                                    borderRadius: '8px',
                                    '&:hover': { bgcolor: '#03C8FF' }
                                }}
                                onClick={() => handleClassSelect(cr.number)}
                            >
                            {cr.title}
                            </Button>
                        </Grid>
                    ))}
                </Grid>

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 4
                    }}
                >
                    
                </Box>
            </Box>
    )
}

export default Classroom