import React, { useMemo } from "react";
import { Box, Button, Typography } from "@mui/material";

interface Props {
    lesson: Object
}

export default function Material({ lesson }) {


    const handleViewText = (text: String, index: Number) => {
        if (text.includes('h**')) {
            return <Typography variant="h6" sx={{ m: 4 }} key={index}>{text.replace('h**', '')}</Typography>
        } else if (text.includes('s**')) {
            return <Typography variant="subtitle1" sx={{ m: 2 }} key={index}>{text.replace('s**', '')}</Typography>
        } else if (text.includes('p**')) {
            return <Typography variant="body1" sx={{ my: 4 }} key={index}>{text.replace('p**', '')}</Typography>
        } else if (text.includes('t**')) {
            return <Typography variant="body1" key={index}>{text.replace('t**', '')}</Typography>
        } else if (text.includes('b**')) {
            return <Typography variant="button" sx={{ m: 2 }} key={index}>{text.replace('b**', '')}</Typography>
        }
    }

    console.log(lesson)
    return (
        <Box
            sx={{
                width: '90%',
                margin: 'auto',
                display: 'grid',
                gridTemplateColumns: `repeat(2, minmax(300px, 1fr))`
            }}
        >
            <Box>
                <Typography variant="h5" textAlign="center" sx={{ my: 4 }}>Teaching Material</Typography>
                {
                    lesson.explanation.map((ex, index) => (
                        handleViewText(ex, index)
                    ))
                }
            </Box>
            <Box sx={{ textAlign: "center" }}>
                <Typography variant="h5" textAlign="center" sx={{ my: 4 }}>Vocabulary</Typography>
                {
                    lesson.vocabulary.map((voc, index) => (
                        <Typography variant="button" sx={{ mx: 4, my: 2 }} key={index}>{voc}</Typography>
                    ))
                }
                {
                    lesson.audio.map((aud, index) => (
                        <Box sx={{ width: '100%', m: 4 }} key={index}>
                            <audio controls>
                                <source src={aud} type="audio/mpeg" />
                                Your browser does not support the audio element.
                            </audio>
                        </Box>
                    ))
                }
            </Box>
        </Box>
    );
}
