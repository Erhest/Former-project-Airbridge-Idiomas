"use client"
import { Box, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import OpeningScreen from "@/components/opening/page";

export default function Challenge(props: Object) {
    const router = useRouter()
    const [showOpeningScreen, setShowOpeningScreen] = useState(false)

    useEffect(() => {
        httpRequest()
    }, [])

    const httpRequest = async () => {
        //  solicitações HTTP, se necessário
    }

    const handleContinue = () => {
        router.push('/challenge/?lang=en')
    }

    return (
        <Box>
            {showOpeningScreen ? (
                <OpeningScreen
                    onContinue={handleContinue}
                    onBook={() => {}}
                    onVideo={() => {}}
                    options={[1]}
                />
            ) : (
                <Button onClick={() => setShowOpeningScreen(true)}>Daily challenge</Button>
            )}
        </Box>
    )
}