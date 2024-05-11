import React from 'react';
import { List, ListItem, ListItemText, ListItemIcon, Typography } from '@mui/material';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';

interface Word {
    id: number
    word: string
    audio: string
}

interface Props {
    dictionary: Word[]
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

const DictionaryComponent: React.FC<Props> = ({ dictionary }) => {
    // Função para verificar se uma palavra contém outra palavra
    const containsWord = (word: string, query: string): boolean => {
        return removeAcento(word).includes(removeAcento(query));
    };

    return (
        <div>
            <Typography variant="h4" gutterBottom>Meu Dicionário</Typography>
            <List>
                {dictionary.map(word => (
                    <ListItem key={word.id}>
                        <ListItemIcon>
                            <AudiotrackIcon />
                        </ListItemIcon>
                        <ListItemText primary={word.word} />
                        <audio controls>
                            <source src={word.audio} type="audio/mpeg" />
                            Seu navegador não suporta áudio HTML.
                        </audio>
                    </ListItem>
                ))}
            </List>
        </div>
    )
}

export default DictionaryComponent