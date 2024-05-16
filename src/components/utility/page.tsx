import React, { useState } from 'react';
import { List, ListItem, ListItemText, ListItemIcon, Typography, Button } from '@mui/material';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';

interface Word {
    id: number
    word: string
    audio: string
    translate: string[]
    origem: string
}

interface Props {
    dictionary: Word[]
}

const DictionaryComponent: React.FC<Props> = ({ dictionary }) => {
    const [selectedWord, setSelectedWord] = useState<Word | null>(null)

    const handleClick = (word: Word) => {
        setSelectedWord(word)
    }

    function removeAcento(text: string): string {
        text = text.toLowerCase()
        text = text.replace(new RegExp('[ÁÀÂÃ]', 'gi'), 'a')
        text = text.replace(new RegExp('[ÉÈÊ]', 'gi'), 'e')
        text = text.replace(new RegExp('[ÍÌÎ]', 'gi'), 'i')
        text = text.replace(new RegExp('[ÓÒÔÕ]', 'gi'), 'o')
        text = text.replace(new RegExp('[ÚÙÛ]', 'gi'), 'u')
        text = text.replace(new RegExp('[Ç]', 'gi'), 'c')
        text = text.replaceAll('.', '')
        text = text.replaceAll(',', '')
        text = text.replaceAll('!', '')
        text = text.replaceAll('?', '')
        return text.trim()
    }

    return (
        <>
            <Typography variant="h4" gutterBottom>Meu Dicionário</Typography>
            <List>
                {dictionary?.map(word => (
                    <ListItem key={word.id}>
                        <ListItemIcon>
                            <AudiotrackIcon />
                        </ListItemIcon>
                        <ListItemText primary={word.word} />
                        <Button onClick={() => handleClick(word)}>Verificar</Button>
                    </ListItem>
                ))}
            </List>

            {selectedWord && (
                <div>
                    <Typography variant="h5">{selectedWord.word}</Typography>
                    <Typography variant="body1">Tradução: {selectedWord.translate.join(', ')}</Typography>
                    <Typography variant="body1">Origem: {selectedWord.origem}</Typography>
                    <audio controls>
                        <source src={selectedWord.audio} type="audio/mpeg" />
                        Seu navegador não suporta áudio HTML.
                    </audio>
                </div>
            )}
        </>
    )
}


export default DictionaryComponent