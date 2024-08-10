import React, { useMemo } from "react";
import { Box, Button, Typography } from "@mui/material";

interface Props {
    lesson: Object
}

export default function Material({ lesson }) {


    const handleViewText = (text: String, index: Number) => {
        if (text.includes('h**')) {
            return <Typography variant="h6" sx={{ m: 2 }} key={index}>{text.replace('h**', '')}</Typography>
        } else if (text.includes('s**')) {
            return <Typography variant="subtitle1" sx={{ m: 2 }} key={index}>{text.replace('s**', '')}</Typography>
        } else if (text.includes('p**')) {
            return <Typography variant="body1" sx={{ my: 2 }} key={index}>{text.replace('p**', '')}</Typography>
        } else if (text.includes('t**')) {
            return <Typography variant="body1" key={index}>{text.replace('t**', '')}</Typography>
        } else if (text.includes('b**')) {
            return <Typography variant="button" sx={{ m: 2 }} key={index}>{text.replace('b**', '')}</Typography>
        }
    }

    return (
        <Box
            sx={{
                width: '90%',
                margin: 'auto',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            <Box>
                <Typography variant="h5" textAlign="center" sx={{ my: 4 }}>Teaching Material</Typography>
                {
                    lesson?.explanation.map((ex, index) => (
                        handleViewText(ex, index)
                    ))
                }
            </Box>

            <Typography variant="h5" textAlign="center" sx={{ my: 4 }}>Vocabulary</Typography>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 2,
                    margin: "auto",
                    marginTop: 2,
                    fontSize: "0.8em"
                }}
            >
                {
                    lesson?.vocabulary.map((voc, index) => (
                        <Typography variant="button" sx={{ mx: 1, my: 1 }} key={index}>{voc}</Typography>
                    ))
                }

                {
                    lesson?.audio.map((aud, index) => (
                        <Box sx={{ m: 1 }} key={index}>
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
