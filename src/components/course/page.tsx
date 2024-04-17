import React, { useEffect, useState } from "react";
import { Avatar, Box, Button, List, ListItem, ListItemAvatar, ListItemText, Typography } from "@mui/material";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Videos from "./videos";

interface CourseProps {
    // Defina os tipos corretos para as props, se necessário
}

const Course: React.FC<CourseProps> = (props) => {
    const [level, setLevel] = useState<number | null>(null);

    useEffect(() => {
        // Aqui você pode chamar a função para fazer a solicitação HTTP
        // httpRequest();
    }, []);

    const handleGoBack = () => {
        setLevel(null);
    };

    const handleClick = (level: number) => {
        setLevel(level);
    };

    // Função para a solicitação HTTP, você pode implementá-la conforme necessário
    const httpRequest = async () => {
        // Implementação da solicitação HTTP
    };

    if (level !== null) {
        return <Videos level={level} goBack={handleGoBack} />;
    }

    return (
        <Box
            sx={{
                width: '80%', margin: 'auto', paddingBottom: '100px'
            }}
        >
            <Typography>Course</Typography>
            <Button>Continue where I left off</Button>
            <Box>
                <List
                    sx={{ width: '100%', cursor: 'pointer' }}
                    component="nav"
                    aria-labelledby="nested-list-subheader"
                    subheader={
                        'Basic'
                    }
                >
                    <ListItem onClick={() => handleClick(1)}>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Basic 1" secondary="31 videos" />
                    </ListItem>
                    <ListItem onClick={() => handleClick(2)}>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Basic 2" secondary="32 videos" />
                    </ListItem>
                    <ListItem onClick={() => handleClick(3)}>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Basic 3" secondary="30 videos" />
                    </ListItem>
                </List>

                {/* Adicione mais listas aqui conforme necessário */}

            </Box>
        </Box>
    );
};

export default Course;
