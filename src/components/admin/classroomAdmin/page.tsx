import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, FormControl, InputLabel, MenuItem, Modal, Select, TextField, Tooltip, Typography } from '@mui/material'
import React, { useEffect, useMemo, useState } from 'react'
import axiosInstance from '../../../../axios'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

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

const ClassroomAdmin = () => {
  const [loading, setLoading] = useState<Boolean>(true)
  const [courses, setCourses] = useState<Array>([])
  const [classroom, setClassroom] = useState<Array>([])
  const [open, setOpen] = useState(false);
  const [courseID, setCourseID] = useState(null)
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [txtSearch, setTxtSearch] = useState('')

  const listClassroomCourse = classroom?.filter((item) => item.courseId == courseID)[0]

  console.log(listClassroomCourse)

  const filterList = useMemo(() => {
    const id = listClassroomCourse?.courseId;
    const txtTrimmed = txtSearch.trim().toLowerCase();

    const filteredModules = listClassroomCourse?.modules.map((module) => {
      const filteredExercises = module?.classrooms.filter((cl) => {
        return (
          (cl?.title && cl.title.toLowerCase().includes(txtTrimmed)) ||
          (cl?.description && cl.description.toLowerCase().includes(txtTrimmed)) ||
          (cl?.theme && cl.theme.toLowerCase().includes(txtTrimmed)) ||
          (cl?.explanation && cl.explanation.some((res) => res.toLowerCase().includes(txtTrimmed))) ||
          (cl?.vocabulary && cl.vocabulary.some((opt) => opt.toLowerCase().includes(txtTrimmed)))
        );
      });

      return {
        ...module,
        classrooms: filteredExercises
      };
    });

    return { courseId: id, modules: filteredModules };
  }, [listClassroomCourse, txtSearch]);


  useEffect(() => {
    httpRequestCourse()
  }, [])

  const handleDelete = (name: string, array: string) => {
    if (questions[array] && Array.isArray(questions[array])) {
      const arr = questions[array].filter((item: string) => item !== name);
      setQuestions({ ...questions, [array]: arr });
    } else {
      console.error(`Array ${array} not found in questions or is not an array`);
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

  const httpRequestCourse = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/admin/list-classroom`)
      console.log(response.data)
      setCourseID(response.data[0].courseId)
      setClassroom(response.data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const criateChip = (name) => {
    <Chip label={name} variant="outlined" onDelete={handleDelete} />
  }

  const handleCreateClasrrom = async () => {
    const body = {
      course: '667410f8a557fa2dad807aef',
      video: 'https://www.youtube.com/embed/PqvaEVV_zNg?si=kJBoAC1NQtlQhdWB',
      image: ['https://airbridge.com.br/imgAluno/AlunoMateriaIngles/Basic/B1/xAula,P201.jpg.pagespeed.ic.8pOqc5EoMJ.webp'],
      audio: ['https://drive.usercontent.google.com/download?id=1qTZdswIbMUFUwuqvsYd6wQYhtOoo12Fd&export=download&authuser=0&confirm=t&uuid=13cbdc06-c406-4d58-ba84-09e3011916ad&at=APZUnTWAcys-6AKh65lJYVC3BgDR:1719154129627', 'https://drive.usercontent.google.com/download?id=1c80Z7inpHDY_2e5R4WiQg7-1FwyTbVlE&export=download&authuser=0&confirm=t&uuid=29236184-233f-4d73-a0b1-9500b4ec23ff&at=APZUnTV4ATS4IRXXbJPkcfNJPewG:1719154128970'],
      module: 'b1',
      explanation: ['p**Em uma conversa, temos um início e um final. São chamados greetings e farewell. Os greetings são as palavras que usamos para iniciarmos uma conversa. Como exemplo, temos:', 'b**Hi', 'b**Hello', 'b**Hey', 'b**How are you?', 'b**What’s up?', 'b**Good morning', 'b**Good afternoon', 'b**Good evening', 'b**Nice to meet you', 'p**Já o farewell é a despedida, que é usada para encerrarmos uma conversa. Temos:', 'b**Bye', 'b**Bye bye', 'b**Goodbye', 'b**See you', 'b**See you later', 'b**See you soon', 'b**See you tomorrow', 'b**Good night', 'b**Take care', 'b**So long', 'b**Nice to meet you'], // p** - Paragrafo, b** - butão inline, s** - subtitulo, h** - titulo 
      vocabulary: ['Hi', 'Hello', 'Hey', 'How are you?', 'What’s up?', 'Good morning', 'Good afternoon', 'Good evening', 'Nice to meet you', 'Bye', 'Bye bye', 'Goodbye', 'See you', 'See you later', 'See you soon', 'See you tomorrow', 'Good night', 'Take care', 'So long', 'Nice to meet you'],
      avatar: 'https://airbridge.com.br/imgAluno/AlunoMateriaIngles/Basic/B1/xAula,P201.jpg.pagespeed.ic.8pOqc5EoMJ.webp',
      title: 'Greetings and Farewell',
      description: 'Como começar uma conversa, usando: oi, olá, como você está?, bom dia, boa tarde etc. E como terminar uma conversa, usando: tchau, adeus, boa noite, até logo, prazer em te conhecer etc.',
      theme: 'Greetings and Farewell',
      number: 1,
      status: true,
    }
    try {
      const response = await axiosInstance.post(`/admin/create-classroom`, body)
      console.log(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const handleUpdateToggleClassroom = async (classroom: Object, value: String) => {
    const body = {
      ...classroom, [value]: !classroom[value]
    }
    try {
      await axiosInstance.post(`/admin/create-classroom`, body)
      httpRequestCourse()
    } catch (error) {
      console.log(error)
      alert('Error, tente novemente!\n' + error.message)
    }
  }

  const handleDeleteClassrom = async (id: String) => {
    try {
      const response = await axiosInstance.delete(`/admin/classroom/${id}`)
      httpRequestCourse()
    } catch (error) {
      console.log(error)
      alert('Error, tente novemente!\n' + error.message)
    }
  }

  const handleUpdateClassroom = (item: Object) => {
    setClassroom(item)
    handleOpen()
  }

  if (loading)
    return <Typography>Loading. . .</Typography>

  console.log(filterList)
  return (
    <Box>
      <Button onClick={handleOpen} variant='contained'>Inserir aula</Button>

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
            defaultChecked={classroom[0]?.courseId}
            defaultValue={classroom[0]?.courseId}
            onChange={(e) => setCourseID(e.target.value)}
            sx={{ bgcolor: 'white' }}
          >
            {
              classroom.map((c, i) => (
                <MenuItem value={c.courseId} key={i}>{c.courseName}</MenuItem>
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
                <Typography fontWeight='bold'>{c.moduleName}</Typography>
                <Typography fontWeight='bold'>Aulas: {c?.classrooms?.length}</Typography>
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
                c?.classrooms?.map((cl, j) => (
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
                    fontSize='0.5em'
                  >
                    <Box>
                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Título</Box>
                        <Typography variant='subtitle1'>{cl.number} - {cl.title}</Typography>
                      </Box>

                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Descrição</Box>
                        <Typography variant='subtitle1'>{cl.description} - {cl.title}</Typography>
                      </Box>

                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Vocabulário</Box>
                        {cl.vocabulary.map((r, k) => (
                          <Button key={k} variant='contained' sx={{ mx: 1 }}>{r}</Button>
                        ))}
                      </Box>

                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Explicação</Box>
                        {cl.explanation.map((r, k) => (
                          <Button key={k} variant='outlined' sx={{ mx: 1 }}>{r}</Button>
                        ))}
                      </Box>

                      <Box component='fieldset' sx={{ p: 1, borderRadius: 1 }}>
                        <Box component='legend' sx={{ px: 1 }}>Tema</Box>
                        <Typography>{cl?.theme}</Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        height: '100%',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                      }}
                    >
                      <img src={cl.avatar} alt={cl?.avatar}  width={100} height={100}/>
                      <Box>
                        <Box
                          sx={{
                            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 2
                          }}
                        >
                          <Tooltip title={cl?.status ? 'Click para Ocultar a aula' : 'Click para tornar aula visível'}>
                            <Button variant={cl?.status ? 'contained' : 'text'} color={cl?.status ? 'success' : 'error'} onClick={() => handleUpdateToggleClassroom(cl, 'status')}>{cl?.status ? 'Visível' : 'Oculto'}</Button>
                          </Tooltip>
                          <Tooltip title='Alterar exercício'>
                            <Button variant='contained' onClick={() => handleUpdateClassroom(cl)}>Atualizar exercício</Button>
                          </Tooltip>
                          <Tooltip title='Deletar exercício'>
                            <Button variant='text' color='error' onClick={() => handleDeleteClassrom(cl._id)}>Deletar exercício</Button>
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
      {/* 
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" textAlign='center'>
            Inserir uma nova aula no curso.
          </Typography>
          <Box sx={{ mt: 2, width: '90%', margin: 'auto', maxHeight: '600px', overflowY: 'auto' }}>
            <form>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Curso</InputLabel>
                <Select
                  required
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={classroom[0].courseId}
                  label="Age"
                  onChange={(e) => setClassroom({ ...classroom, course: e.target.value })}
                >
                  {
                    courses.map((c, i) => (
                      <MenuItem value={c.courseId} key={i}>{c.courseName}</MenuItem>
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
                  value={classroom[0].modules[0].code}
                  label="module"
                  onChange={(e) => setClassroom({ ...classroom, module: e.target.value })}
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
              <Box>
                <TextField id="outlined-basic" label="Título da aula" variant="outlined" type='text' fullWidth required
                  onChange={(e) => setClassroom({ ...classroom, title: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Descrição da aula" variant="outlined" type='text' fullWidth required
                  onChange={(e) => setClassroom({ ...classroom, description: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Url aula" variant="outlined" type='url' fullWidth required
                  onChange={(e) => setClassroom({ ...classroom, video: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Número da aula" variant="outlined" type='number' fullWidth required
                  onChange={(e) => setClassroom({ ...classroom, number: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Tema da aula" variant="outlined" type='text' fullWidth required
                  onChange={(e) => setClassroom({ ...classroom, theme: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Avatar (Imagem de capa)" variant="outlined" type='text' fullWidth
                  onChange={(e) => setClassroom({ ...classroom, avatar: e.target.value })}
                />
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
              >
                {/* <TextField id="outlined-basic" label="Imagens (Nome da imagem.webp" variant="outlined" type='text'
                  onChange={(e) => setClassroom({ ...classroom, image: [...classroom?.image, e.target.value] })}
                />
                <Button variant='text' onClick={}>Add</Button>
                {
                  classroom?.image?.map((img, i) => (
                    criateChip(img)
                  ))
                } 
              </Box>


            </form>
          </Box>
          <Box textAlign='center' marginY={4}>
            <Button variant='text' color='error' onClick={handleClose}>Cancelar</Button>
            <Button variant='contained' onClick={handleCreateClasrrom}>Cadastrar</Button>
          </Box>
        </Box>
      </Modal>
       */}
    </Box>
  )
}

export default ClassroomAdmin