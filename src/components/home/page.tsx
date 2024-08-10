"use client"
import { Box, Button, Divider, FormControl, Grid, InputLabel, List, ListItem, ListItemButton, ListItemText, MenuItem, Paper, Select, Typography } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "../../../axios";
import { UserContext } from "@/contexts/UserProvider";

export default function Home() {
    const route = useRouter()
    const { user } = useContext(UserContext)
    const [courses, setCourses] = useState([])
    const [pagamento, setPagamento] = useState(12);

    const handleChange = (event: SelectChangeEvent) => {
        setPagamento(event.target.value as int);
    };

    useEffect(() => {
        return () => {

        }
    }, [])

    const handleContinue = () => {
        route.push(`${user?.continue[0] || '/classroom?course=en&level=b1&classs=1'}`)
    }
    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    gap: 5,
                    padding: 5,
                    borderRadius: 2,
                    width: "80vw",
                    margin: "auto",
                    marginTop: 10,
                }}
            >
                <Button variant="contained" onClick={handleContinue}>
                    Continuar de onde parei
                </Button>
            </Box>
            {
                !user?.plan
                &&
                <Box
                    sx={{
                        minWidth: '100%',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'baseline',
                        gap: 2,
                        overflowX: 'auto'
                    }}
                >
                    {/* <FormControl 
                        sx={{
                            margin: 2,
                            width: '50%',
                            marginTop: '4px',
                            marginX: '25%',
                            color: 'white',
                            background: 'white',
                            borderRadius: 2
                        }}
                    >
                        <InputLabel id="demo-simple-select-label">Pagamento</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={pagamento}
                            label="Pagametno"
                            onChange={handleChange}
                        >
                            <MenuItem value={12}>Mensal</MenuItem>
                            <MenuItem value={4}>Trimestral</MenuItem>
                            <MenuItem value={1}>Anual</MenuItem>
                        </Select>
                    </FormControl> */}
                    <Box
                        sx={{
                            minWidth: '300px',
                            bgcolor: 'white',
                            marginX: 2,
                            padding: 2,
                            borderRadius: 2,
                            color: 'black'
                        }}
                    >
                        <Typography variant="h5" component='h2' textAlign='center' my={2}>Basic</Typography>
                        <Divider />
                        <List sx={{ padding: 2 }}>
                            <ListItem disablePadding>
                                <ListItemText primary="Vídeo aulas" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="E-Book" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Exercícios" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Desafios" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Certificado" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Lives" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;" />
                            </ListItem>
                        </List>
                        <Divider />
                        <Typography variant="h5" component='h2' textAlign='center' my={2}>
                            R$ 99,90
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            minWidth: '300px',
                            bgcolor: 'white',
                            marginX: 2,
                            padding: 2,
                            borderRadius: 2,
                            color: 'black'
                        }}
                    >
                        <Typography variant="h5" component='h2' textAlign='center' my={2}>Basic +</Typography>
                        <Divider />
                        <List sx={{ padding: 2 }}>
                            <ListItem disablePadding>
                                <ListItemText primary="Vídeo aulas" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="E-Book" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Exercícios" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Desafios" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Certificado" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Lives" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="1 Aula particular por semana" />
                            </ListItem>
                        </List>
                        <Divider />
                        <Typography variant="h5" component='h2' textAlign='center' my={2}>R$ 149,90</Typography>
                    </Box>
                    <Box
                        sx={{
                            minWidth: '300px',
                            bgcolor: 'white',
                            marginX: 2,
                            padding: 2,
                            borderRadius: 2,
                            color: 'black'
                        }}
                    >
                        <Typography variant="h5" component='h2' textAlign='center' my={2}>Premiun</Typography>
                        <Divider />
                        <List sx={{ padding: 2 }}>
                            <ListItem disablePadding>
                                <ListItemText primary="Vídeo aulas" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="E-Book" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Exercícios" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Desafios" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Certificado" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="Lives" />
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemText primary="2 Aulas particular por semana" />
                            </ListItem>
                        </List>
                        <Divider />
                        <Typography variant="h5" component='h2' textAlign='center' my={2}>R$ 199,90</Typography>
                    </Box>
                </Box>
            }
        </Box>
    )
}
