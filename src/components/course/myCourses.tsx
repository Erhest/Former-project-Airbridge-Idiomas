import React from "react";
import { Box, Button, Typography, Card, CardContent, Grid, IconButton } from "@mui/material";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

interface Course {
    name: string;
    description: string;
    buttonText: string;
    color: string;
}

const courses: Course[] = [
    {
        name: "Inglês",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        buttonText: "Começar",
        color: "#00B5E2"
    },
    {
        name: "Alemão",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        buttonText: "Em breve",
        color: "#000000"
    },
    {
        name: "Espanhol",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        buttonText: "Em breve",
        color: "#FFAB00"
    },
    {
        name: "Japonês",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        buttonText: "Em breve",
        color: "#FF0000"
    }
]

const MeusCursos: React.FC = () => {
    return (
        <Box
            sx={{
                width: { xs: '100%', md: '80%' },
                margin: 'auto',
                paddingBottom: '20px',
                paddingX: { xs: '10px', md: '0' },
                overflowY: 'auto'
            }}
        >
            <Box my={2}>
                <Typography variant="h4" component="h1" textAlign="center" gutterBottom>
                    Meus Cursos
                </Typography>
                <Typography variant="body1" textAlign="center" gutterBottom>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </Typography>
            </Box>
            {courses.map((course, index) => (
                <Card key={index} sx={{ marginBottom: '20px', backgroundColor: course.color, color: 'white' }}>
                    <CardContent>
                        <Grid container spacing={2} alignItems="center">
                            <Grid item xs={9}>
                                <Typography variant="h5" component="div">
                                    {course.name}
                                </Typography>
                                <Typography variant="body2">
                                    {course.description}
                                </Typography>
                            </Grid>
                            <Grid item xs={3} textAlign="right">
                                <Button variant="contained" sx={{ backgroundColor: 'white', color: course.color }}>
                                    {course.buttonText}
                                </Button>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            ))}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    backgroundColor: '#333',
                    padding: '10px',
                    borderRadius: '10px',
                    marginTop: '20px'
                }}
            >
                <IconButton>
                    <PlayArrowIcon sx={{ color: 'white' }} />
                </IconButton>
                <IconButton>
                    <PlayArrowIcon sx={{ color: 'white' }} />
                </IconButton>
                <IconButton>
                    <PlayArrowIcon sx={{ color: 'white' }} />
                </IconButton>
                <IconButton>
                    <PlayArrowIcon sx={{ color: 'white' }} />
                </IconButton>
            </Box>
        </Box>
    )
}

export default MeusCursos