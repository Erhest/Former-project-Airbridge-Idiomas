import React from "react";
import { Box, Button, Typography } from "@mui/material";

interface BookProps {
    onContinue: () => void
}

const Book: React.FC<BookProps> = ({ onContinue }) => {
    return (
        <Box>
            <Typography variant="h4">Livro</Typography>
            <Typography variant="body1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam accumsan
                ultrices turpis, vel dictum nulla tincidunt ut. Integer vitae dapibus mauris.
                Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia
                curae; Integer vehicula mauris nec erat ultricies posuere.
            </Typography>
            <Button onClick={onContinue} variant="contained">Ir para o Exercício</Button>
        </Box>
    )
}

export default Book;
