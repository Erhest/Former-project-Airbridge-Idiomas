"use client"
import { Avatar, Box, Button, List, ListItem, ListItemAvatar, ListItemText, ListSubheader, Typography } from "@mui/material";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Videos from "./videos";

export default function Course(props: Object) {
    // const { course } = props
    const [module, setModule] = useState('')

    useEffect(() => {
        httpRequest()

    }, [])

    const handleVideos = () => {
        return <Videos />
    }

    const handleGoBack = () => {
        setModule('')
    }

    const httpRequest = async () => {

    }

    if(module)
        return <Videos module={module} goBack={handleGoBack} />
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
                    sx={{ width: '100%', cursor: 'pointer'}}
                    component="nav"
                    aria-labelledby="nested-list-subheader"
                    subheader={
                            'Basic'
                    }
                >
                    <ListItem onClick={() => setModule(1)}>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Basic 1" secondary="31 videos" />
                    </ListItem>
                    <ListItem>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Basic 2" secondary="32 videos" />
                    </ListItem>
                    <ListItem>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Basic 3" secondary="30 videos" />
                    </ListItem>
                </List>

                <List
                    sx={{ width: '100%'}}
                    component="nav"
                    aria-labelledby="nested-list-subheader"
                    subheader={
                            'Intermediary'
                    }
                >
                    <ListItem>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Intermediary 1" secondary="31 videos" />
                    </ListItem>
                    <ListItem>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Intermediary 2" secondary="32 videos" />
                    </ListItem>
                    <ListItem>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Intermediary 3" secondary="30 videos" />
                    </ListItem>
                </List>

                <List
                    sx={{ width: '100%'}}
                    component="nav"
                    aria-labelledby="nested-list-subheader"
                    subheader={
                            'Advanced'
                    }
                >
                    <ListItem>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Advanced 1" secondary="31 videos" />
                    </ListItem>
                    <ListItem>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Advanced 2" secondary="32 videos" />
                    </ListItem>
                    <ListItem>
                        <ListItemAvatar>
                            <Avatar>
                                <PlayArrowIcon />
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary="Advanced 3" secondary="30 videos" />
                    </ListItem>
                </List>
            </Box>
        </Box>
    );
}
