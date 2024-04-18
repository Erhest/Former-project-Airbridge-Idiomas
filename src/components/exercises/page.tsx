"use client"
import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import OpeningScreen from "../opening/page";

export default function Exercises(props: Object) {
    // const { exercise } = props
    const exercises = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    const router = useRouter()
    const [showOpeningScreen, setShowOpeningScreen] = useState(true)

    useEffect(() => {
        httpRequest()
    }, [])
    
    const handleContinue = () => {
        setShowOpeningScreen(false);
    }

    const handleBook = () => {
        router.push("../book/page");
    }

    const handleVideo = () => {
        router.push("../video/page");
    }

    const httpRequest = async () => {

    }

    return (
        <Box>
            <Typography>exercise</Typography>
            <Box>
                {showOpeningScreen && (
                    <OpeningScreen onContinue={handleContinue} onBook={handleBook} onVideo={handleVideo} />
                )}
            </Box>
            <Box
                sx={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2
                }}
            >
                <Typography>Basic 1</Typography>
                {
                    exercises.map((classroom, i) => (
                        <Button key={i} onClick={() => router.push('/exercise?language=en&module=1')}>Classroom {classroom}</Button>
                    ))
                }
            </Box>
        </Box>
    )
}
