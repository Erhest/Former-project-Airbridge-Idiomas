import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, FormControl, InputLabel, MenuItem, Modal, Select, Snackbar, Switch, TextField, Tooltip, Typography } from '@mui/material'
import React, { useEffect, useMemo, useState } from 'react'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import axiosInstance from '../../../../axios'

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '80%',
  height: "80%",
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const ExerciseAdmin = () => {
  const [themes, setThemes] = useState<Array>(['Greetings & Farewell', 'Personal Information', 'Treatment Pronouns', 'Hints on Politeness', 'Verb to be and Personal Pronouns', 'The Alphabet & Spelling', 'Numbers', 'MATH OPERATIONS / CHARACTERS', 'Countries and Nationality', 'Indefinite / Definite Articles', 'Regular and irregular plural forms', 'Demonstrative Pronouns', 'Present Simple', 'Imperatives', 'Colors', 'Professions', 'Animals', 'Subjects', 'Likes / Dislikes', 'Physical Description', 'Personality / Adjectives', 'Good x bad', 'Family', 'Possessive case', 'Possessive Adjectives', 'Giving directions', 'Prepositions of place', 'Prepositions of location', 'Prepositions of time', 'date','Simple Past','Reflexive Pronouns','Question Words + Simple Past'])
  const [loading, setLoading] = useState<Boolean>(true)
  const [courses, setCourses] = useState<Array>([])
  const [classroom, setClassroom] = useState<Object>({})
  const [questions, setQuestions] = useState<Object>({})
  const [exercises, setExercises] = useState<Object>([])
  const [courseID, setCourseID] = useState(null)
  const [open, setOpen] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false)
  const [message, setMessage] = useState<String>('')
  const [txtSearch, setTxtSearch] = useState('')
  const characters = ['Kenji', 'Luna', 'Kelvin', 'Viktor', 'Mark', 'Kitty', 'Darwin', 'Jim']
  const listExerciseCourse = exercises?.filter((item) => item.course == courseID)[0]

  const filterList = useMemo(() => {
    const id = listExerciseCourse?.course;
    const txtTrimmed = txtSearch.trim().toLowerCase();

    const filteredModules = listExerciseCourse?.modules.map((module) => {
      const filteredExercises = module?.exercises.filter((ex) => {
        return (
          (ex?.question && ex.question.toLowerCase().includes(txtTrimmed)) ||
          (ex?.theme && ex.theme.toLowerCase().includes(txtTrimmed)) ||
          (ex?.character && ex.character.toLowerCase().includes(txtTrimmed)) ||
          (ex?.response && ex.response.some((res) => res.toLowerCase().includes(txtTrimmed))) ||
          (ex?.optionsButton && ex.optionsButton.some((opt) => opt.toLowerCase().includes(txtTrimmed)))
        );
      });

      return {
        ...module,
        exercises: filteredExercises
      };
    });

    return { course: id, modules: filteredModules };
  }, [listExerciseCourse, txtSearch]);

  const handleClickSnackbar = (message: String) => () => {
    setMessage(message)
    setOpenSnackbar(true);
  }

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  }

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false)
    setQuestions({})
    document.querySelector('form').reset()
  };

  useEffect(() => {
    httpRequestCourse()
    httpRequest()
    return () => {

    }
  }, [])

  useEffect(() => {
    httpRequest()
  }, [courseID])

  const handleDelete = (name: string, array: string) => {
    if (questions[array] && Array.isArray(questions[array])) {
      const arr = questions[array].filter((item: string) => item !== name);
      setQuestions({ ...questions, [array]: arr });
    } else {
      console.error(`Array ${array} not found in questions or is not an array`);
    }
  }

  const httpRequest = async () => {
    if (!courseID)
      return
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/admin/list-exercises`)
      setExercises(response.data)
      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  const httpRequestCourse = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/course`)
      setCourseID(response.data[0]?._id)
      setCourses(response.data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const handleInsertItem = (element: String, array: String, e: Event) => {
    e.preventDefault()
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
    handleClickSnackbar('Inserir curso')
    const body = {
      ...questions
    }
    if (!questions.course)
      return alert('Inserir curso') // handleClickSnackbar('Inserir curso')
    if (!questions.module)
      return alert('Inserir módulo') // handleClickSnackbar('Inserir módulo')
    if (!questions.character)
      return alert('Inserir personagem') // handleClickSnackbar('Inserir personagem')
    if (!questions.theme)
      return alert('Inserir tema') // handleClickSnackbar('Inserir tema')
    if (!questions.question)
      return alert('Inserir questão') // handleClickSnackbar('Inserir questão')
    if (!questions.response)
      return alert('Inserir resposta') // handleClickSnackbar('Inserir resposta')
    if (!questions.status)
      if (!confirm("O exercício realmente ficara oculto?\nEither OK or Cancel."))
        return

    try {
      const response = await axiosInstance.post(`/admin/create-exercise`, body)
      handleClose()
    } catch (error) {
      console.log(error)
      alert('Error, tente novemente!\n' + error.message)
    }
  }

  const handleUpdateToggleExercise = async (question: Object, value: String) => {
    const body = {
      ...question, [value]: !question[value]
    }
    try {
      await axiosInstance.post(`/admin/create-exercise`, body)
      httpRequest()
    } catch (error) {
      console.log(error)
      alert('Error, tente novemente!\n' + error.message)
    }
  }

  const handleDeleteExercise = async (id: String) => {
    try {
      const response = await axiosInstance.delete(`/admin/exercise/${id}`)
      httpRequest()
    } catch (error) {
      console.log(error)
      alert('Error, tente novemente!\n' + error.message)
    }
  }

  const handleUpdateExercise = (item: Object) => {
    setQuestions(item)
    handleOpen()
  }

  if (loading)
    return <Typography>Loading. . .</Typography>

  return (
    <Box>
      <Button onClick={handleOpen} variant='contained' mx='auto'>Criar questões</Button>
      <Box sx={{
        my: 2
      }}>
        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">Curso</InputLabel>
          <Select
            required
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            label="Age"
            defaultChecked={courses[0]?._id}
            defaultValue={courses[0]?._id}
            onChange={(e) => setCourseID(e.target.value)}
            sx={{ bgcolor: 'white' }}
          >
            {
              courses.map((c, i) => (
                <MenuItem value={c._id} key={i}>{c.name}</MenuItem>
              ))
            }
          </Select>
        </FormControl>
      </Box>
      <Box

      >
        {filterList?.modules?.map((c, i) => (
          <Accordion key={i}  >

            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Box
                sx={{
                  width: '100%',
                  display: 'flex', justifyContent: 'space-between', px: 2
                }}
              >
                <Typography fontWeight='bold'>{c.name}</Typography>
                <Typography fontWeight='bold'>Exercícios: {c?.exercises?.length}</Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails
              sx={{
                maxHeight: '60vh',
                overflowY: 'auto'
              }}
            >
              <TextField
                label="Pesquisar"
                onChange={(e) => setTxtSearch(e.target.value)}
                fullWidth />
              {
                c?.exercises?.map((ex, j) => (
                  <Box
                    display='flex'
                    justifyContent='space-between'
                    alignItems='center'
                    flexWrap='wrap'
                    border='1px solid'
                    borderRadius='1em'
                    padding={2}
                    marginY={2}
                    gap={2}
                    key={j}
                  >
                    <Box>
                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Pergunta</Box>
                        <Typography variant='subtitle1'>{ex.question}</Typography>
                      </Box>

                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Resposta</Box>
                        {ex.response.map((r, k) => (
                          <Button key={k} variant='contained' sx={{ mx: 1 }}>{r}</Button>
                        ))}
                      </Box>

                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Opções</Box>
                        {ex.optionsButton.map((r, k) => (
                          <Button key={k} variant='outlined' sx={{ mx: 1 }}>{r}</Button>
                        ))}
                      </Box>

                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Tema</Box>
                        <Typography>{ex?.theme}</Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        height: '100%',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                      }}
                    >
                      <img src='' alt={ex?.character} />
                      <Box>
                        <Box
                          sx={{
                            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2
                          }}
                        >
                          <Tooltip title={ex?.test ? 'Click para alterar apenas para exercício' : 'Click para alterar para prova/exercicio'}>
                            <Button variant='outlined' color={ex?.test ? 'success' : 'error'}
                              onClick={() => handleUpdateToggleExercise(ex, 'test')}>{ex?.test ? 'Exercício/Prova' : 'Exercício'}</Button>
                          </Tooltip>
                          <Tooltip title={ex?.status ? 'Click para Ocultar o exercício' : 'Click para tornar exercício visível'}>
                            <Button variant={ex?.status ? 'contained' : 'text'} color={ex?.status ? 'success' : 'error'} onClick={() => handleUpdateToggleExercise(ex, 'status')}>{ex?.status ? 'Visível' : 'Oculto'}</Button>
                          </Tooltip>
                          <Tooltip title='Alterar exercício'>
                            <Button variant='contained' onClick={() => handleUpdateExercise(ex)}>Atualizar exercício</Button>
                          </Tooltip>
                          <Tooltip title='Deletar exercício'>
                            <Button variant='text' color='error' onClick={() => handleDeleteExercise(ex._id)}>Deletar exercício</Button>
                          </Tooltip>
                        </Box>

                      </Box>
                    </Box>
                  </Box>
                ))
              }
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      <Snackbar
        anchorOrigin={{ "vertical": 'top', "horizontal": 'right' }}
        open={openSnackbar}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
        message='test'
      />

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" textAlign='center'>
            Inserir Exercício.
          </Typography>
          <form onSubmit={handleCreateExercise}>
            <Box
              sx={{
                mt: 2,
                display: 'flex', flexDirection: 'column', gap: 2
              }}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Curso</InputLabel>
                <Select
                  required
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="Course"
                  defaultValue={questions?.course}
                  defaultChecked={questions?.course}
                  inputProps={{
                    name: 'Course',
                    id: 'uncontrolled-native',
                  }}
                  onChange={(e) => setQuestions({ ...questions, course: e.target.value })}
                >
                  {
                    courses.map((c, i) => (
                      <MenuItem value={c._id} key={i} >{c.name}</MenuItem>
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
                  defaultValue={questions?.module}
                  defaultChecked={questions?.module}
                  inputProps={{
                    name: 'module',
                    id: 'uncontrolled-native',
                  }}
                  onChange={(e) => setQuestions({ ...questions, module: e.target.value })}
                >
                    {
                      courses.map(c => (
                        c.modules.map((m, i) => (
                          <MenuItem value={m.code} key={i} defaultChecked={m.code == questions?.module}>{m.name}</MenuItem>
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
                  inputProps={{
                    name: 'character',
                    id: 'uncontrolled-native',
                  }}
                  defaultValue={questions?.character}
                  defaultChecked={questions?.character}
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
                <TextField id="outlined-basic" label="Questão (Pergunta, palavra, frase ...)" variant="outlined" type='text' fullWidth required defaultValue={questions?.question}
                  onChange={(e) => setQuestions({ ...questions, question: e.target.value })}
                />
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
                flexWrap='wrap'
              >
                <TextField id="response" label="Resposta" variant="outlined" type='text' onKeyDown={(e) => e.key === 'Enter' ? handleInsertItem('response', 'response', e) : ''}
                  sx={{ width: '80%' }}
                />
                <Button
                  onClick={(e) => handleInsertItem('response', 'response', e)}
                >
                  ADD
                </Button>
                <Box sx={{ width: '100%', overflowX: 'auto', padding: 2 }}>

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
                <TextField id="options" label="Butões de Opção" variant="outlined" type='text' onKeyDown={(e) => e.key === 'Enter' ? handleInsertItem('options', 'optionsButton', e) : ''}
                  sx={{ width: '80%' }}
                />
                <Button
                  onClick={(e) => handleInsertItem('options', 'optionsButton', e)}
                >
                  ADD
                </Button>
                <Box sx={{ width: '100%', overflowX: 'auto', padding: 2 }}>

                  {
                    questions?.optionsButton?.map((r, i) => (
                      createChip(r, 'optionsButton')
                    ))
                  }
                </Box>
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Image (nome img.webp)" variant="outlined" type='text' fullWidth
                  defaultValue={questions?.image}
                  onChange={(e) => setQuestions({ ...questions, image: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Audio (nome audio.mp3)" variant="outlined" type='text' fullWidth
                  defaultValue={questions?.audio}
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
                  defaultValue={questions?.theme}
                  defaultChecked={questions?.theme}
                  inputProps={{
                    name: 'theme',
                    id: 'uncontrolled-native',
                  }}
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
              <Button variant='contained' type='submit'>{questions?._id ? 'Alterar' : 'Cadastrar'}</Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </Box>
  )
}

export default ExerciseAdmin