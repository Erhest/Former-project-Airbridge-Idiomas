import { Box, Button, Chip, FormControl, InputLabel, MenuItem, Modal, Select, Switch, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import axiosInstance from '../../../../axios'

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const ExerciseAdmin = () => {
  const [loading, setLoading] = useState<Boolean>(true)
  const [courses, setCourses] = useState<Array>([])
  const [themes, setThemes] = useState<Array>(['Greetings & Farewell', 'Personal Information', 'Treatment Pronouns', 'Hints on Politeness', 'Verb to be and Personal Pronouns', 'The Alphabet & Spelling', 'Numbers', 'MATH OPERATIONS / CHARACTERS', 'Countries and Nationality', 'Indefinite / Definite Articles', 'Regular and irregular plural forms', 'Demonstrative Pronouns', 'Present Simple', 'Imperatives', 'Colors', 'Professions', 'Animals', 'Subjects', 'Likes / Dislikes', 'Physical Description', 'Personality / Adjectives', 'Good x bad', 'Family', 'Possessive case', 'Possessive Adjectives', 'Giving directions', 'Prepositions of place', 'Prepositions of location', 'Prepositions of time', 'date'])
  const [classroom, setClassroom] = useState<Object>({})
  const [questions, setQuestions] = useState<Object>({})
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const characters = ['Kenji', 'Luna', 'Kelvin', 'Viktor', 'Mark', 'Kitty', 'Darwin', 'Jim']


  useEffect(() => {
    httpRequestCourse()

    return () => {

    }
  }, [])

  const handleDelete = (name: string, array: string) => {
    if (questions[array] && Array.isArray(questions[array])) {
      const arr = questions[array].filter((item: string) => item !== name);
      setQuestions({ ...questions, [array]: arr });
    } else {
      console.error(`Array ${array} not found in questions or is not an array`);
    }
  }

  const httpRequestCourse = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/course`)
      console.log(response.data)
      setCourses(response.data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const handleInsertItem = (element: String, array: String) => {
    const ele = document.getElementById(element)
    if (ele.value.trim()) { // Verifica se o elemento foi encontrado
      setQuestions(prevQuestions => {
        const updatedArray = prevQuestions[array] ? [...prevQuestions[array], ele.value] : [ele.value];
        return {
          ...prevQuestions,
          [array]: updatedArray
        }
      })
      ele.value = ''; // Limpa o valor do input
    } else {
      console.error(`Element with id ${element} not found`);
    }
  }

  const createChip = (name, array) => {
    return <Chip label={name} variant="outlined" onDelete={() => handleDelete(name, array)} />
  }

  const handleCreateExercise = async (e: Event) => {
    e.preventDefault()
    console.log(questions)
    const body = {
      ...questions
    }
    try {
      const response = await axiosInstance.post(`/admin/create-exercise`, body)
      console.log(response.data)
      setQuestions({})
    } catch (error) {
      console.log(error)
    }
    document.querySelector('form').reset()
  }

  if (loading)
    return <Typography>Loading. . .</Typography>

  return (
    <Box>
      <Button>Criar</Button>
      <Button onClick={handleOpen}>Criar questões</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" textAlign='center'>
            Criar questões.
          </Typography>
          <form>
            <Box sx={{ mt: 2, width: '90%', margin: 'auto', maxHeight: '600px', overflowY: 'auto' }}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Curso</InputLabel>
                <Select
                  required
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="Age"
                  onChange={(e) => setQuestions({ ...questions, course: e.target.value })}
                >
                  {
                    courses.map((c, i) => (
                      <MenuItem value={c._id} key={i}>{c.name}</MenuItem>
                    ))
                  }
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Módulo</InputLabel>
                <Select
                  required
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="module"
                  onChange={(e) => setQuestions({ ...questions, module: e.target.value })}
                >
                  {
                    courses.map(c => (
                      c.modules.map((m, i) => (
                        <MenuItem value={m.code} key={i}>{m.name}</MenuItem>
                      ))
                    ))
                  }
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Personagem</InputLabel>
                <Select
                  required
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="character"
                  onChange={(e) => setQuestions({ ...questions, character: e.target.value })}
                >
                  {
                    characters.map((c, i) => (
                      <MenuItem value={c} key={i}>{c}</MenuItem>
                    ))
                  }
                </Select>
              </FormControl>
              <Box>
                <TextField id="outlined-basic" label="Questão (Pergunta, palavra, frase ...)" variant="outlined" type='text' fullWidth required
                  onChange={(e) => setQuestions({ ...questions, question: e.target.value })}
                />
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
                flexWrap='wrap'
              >
                <TextField id="response" label="Resposta" variant="outlined" type='text'
                  sx={{ width: '70%' }}
                />
                <Button
                  onClick={() => handleInsertItem('response', 'response')}
                >
                  ADD
                </Button>
                <Box sx={{ maxWidth: '400px', overflowX: 'auto', padding: 2 }}>

                  {
                    questions?.response?.map((r, i) => (
                      createChip(r, 'response')
                    ))
                  }
                </Box>
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
                flexWrap='wrap'
              >
                <TextField id="options" label="Butões de Opção" variant="outlined" type='text'
                  sx={{ width: '70%' }}
                />
                <Button
                  onClick={() => handleInsertItem('options', 'optionsButton')}
                >
                  ADD
                </Button>
                <Box sx={{ maxWidth: '400px', overflowX: 'auto', padding: 2 }}>

                  {
                    questions?.optionsButton?.map((r, i) => (
                      createChip(r, 'optionsButton')
                    ))
                  }
                </Box>
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Image (nome img.webp)" variant="outlined" type='text' fullWidth
                  onChange={(e) => setQuestions({ ...questions, image: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Audio (nome audio.mp3)" variant="outlined" type='text' fullWidth
                  onChange={(e) => setQuestions({ ...questions, audio: e.target.value })}
                />
              </Box>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Tema do exercicio</InputLabel>
                <Select
                  required
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="theme"
                  onChange={(e) => setQuestions({ ...questions, theme: e.target.value })}
                >
                  {
                    themes.map((t, i) => (
                      <MenuItem value={t} key={i}>{t}</MenuItem>
                    ))
                  }
                </Select>
              </FormControl>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
              >
                <Switch
                  checked={questions?.test ? true : false}
                  onChange={(e) => setQuestions({ ...questions, test: e.target.checked })}
                />
                <Typography>{questions?.test ? 'Pode entrar na prova' : 'Apenas para Exercício'}</Typography>
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
              >
                <Switch
                  checked={questions?.status ? true : false}
                  onChange={(e) => setQuestions({ ...questions, status: e.target.checked })}
                />
                <Typography>{questions?.status ? 'Visível' : 'Oculto'}</Typography>
              </Box>
            </Box>
            <Box textAlign='center' marginY={4}>
              <Button variant='text' color='error' type='reset' onClick={handleClose}>Cancelar</Button>
              <Button variant='contained' type='submit' onClick={handleCreateExercise}>Cadastrar</Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </Box>
  )
}

export default ExerciseAdmin