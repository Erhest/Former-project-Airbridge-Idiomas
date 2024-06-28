import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, FormControl, InputLabel, MenuItem, Modal, Select, Switch, TextField, Tooltip, Typography } from '@mui/material'
import React, { useEffect, useMemo, useState } from 'react'
import axiosInstance from '../../../../axios'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Key, PlayLesson,  } from '@mui/icons-material';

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
  const [lesson, setLesson] = useState<Object>({})
  const [open, setOpen] = useState(false);
  const [courseID, setCourseID] = useState(null)
  const handleOpen = () => setOpen(true)
  
  const handleClose = () => {
    setOpen(false)
    setLesson({})
    document.querySelector('form').reset()
  };

  const [txtSearch, setTxtSearch] = useState('')

  const listClassroomCourse = classroom?.filter((item) => item.courseId == courseID)[0]


  const filterList = useMemo(() => {
    const id = listClassroomCourse?.courseId;
    const name = listClassroomCourse?.courseName;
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

    return { courseId: id, courseName: name, modules: filteredModules };
  }, [listClassroomCourse, txtSearch]);


  useEffect(() => {
    httpRequestClassroom()
    httpRequestCourse()
  }, [])

  const handleDelete = (name: string, array: string) => {
    if (lesson[array] && Array.isArray(lesson[array])) {
      const arr = lesson[array].filter((item: string) => item !== name);
      setLesson({ ...lesson, [array]: arr });
    } else {
      console.error(`Array ${array} not found in lesson or is not an array`);
    }
  }

  const handleInsertItem = (element: String, array: String, e: Event) => {
    e.preventDefault()
    const ele = document.getElementById(element)
    if (ele.value.trim()) { // Verifica se o elemento foi encontrado
      setLesson(prevLesson => {
        const updatedArray = prevLesson[array] ? [...prevLesson[array], ele.value] : [ele.value];
        return {
          ...prevLesson,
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
      const response = await axiosInstance.get(`/course`)
      setCourseID(response.data[0]?._id)
      setCourses(response.data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const httpRequestClassroom = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/admin/list-classroom`)
      setClassroom(response.data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const createChip = (name, array) => {
    return <Chip label={name} variant="outlined" onDelete={() => handleDelete(name, array)} />
  }

  const handleCreateClassrrom = async (e) => {
    e.preventDefault()
    if (!lesson.status)
      if (!confirm("A aula realmente ficará oculta?\nEither OK or Cancel."))
        return
    const body = {
      ...lesson, number: parseInt(lesson.number)
    }
    try {
      const response = await axiosInstance.post(`/admin/create-classroom`, body)
      handleClose()
    } catch (error) {
      console.log(error)
      alert('Error, tente novemente!\n' + error.message)
    }
  }

  const handleUpdateToggleClassroom = async (classroom: Object, value: String) => {
    const body = {
      ...classroom, [value]: !classroom[value]
    }
    try {
      await axiosInstance.post(`/admin/create-classroom`, body)
      httpRequestClassroom()
    } catch (error) {
      console.log(error)
      alert('Error, tente novemente!\n' + error.message)
    }
  }

  const handleDeleteClassrom = async (id: String) => {
    try {
      const response = await axiosInstance.delete(`/admin/classroom/${id}`)
      httpRequestClassroom()
    } catch (error) {
      console.log(error)
      alert('Error, tente novemente!\n' + error.message)
    }
  }

  const handleUpdateClassroom = (item: Object) => {
    setLesson(item)
    handleOpen()
  }

  if (loading)
    return <Typography>Loading. . .</Typography>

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
                  Key={j}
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
                      <img src={cl.avatar} alt={cl?.avatar} width={100} height={100} />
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
          <form onSubmit={handleCreateClassrrom}>
            <Box sx={{
              mt: 2,
              display: 'flex', flexDirection: 'column', gap: 2
            }}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Curso</InputLabel>
                <Select
                  required
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  defaultValue={lesson?.course}
                  defaultChecked={lesson?.course}
                  label="Curso"
                  inputProps={{
                    name: 'course',
                    id: 'uncontrolled-native',
                  }}
                  onChange={(e) => setLesson({ ...lesson, course: e.target.value })}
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
                  defaultValue={lesson?.module}
                  defaultChecked={lesson?.module}
                  label="module"
                  inputProps={{
                    name: 'module',
                    id: 'uncontrolled-native',
                  }}
                  onChange={(e) => setLesson({ ...lesson, module: e.target.value })}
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
                  defaultValue={lesson?.title}
                  onChange={(e) => setLesson({ ...lesson, title: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Descrição da aula" variant="outlined" type='text' fullWidth required defaultValue={lesson?.description}
                  onChange={(e) => setLesson({ ...lesson, description: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="embed do vídeo" variant="outlined" type='text' fullWidth required defaultValue={lesson?.video}
                  onChange={(e) => setLesson({ ...lesson, video: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Número da aula" variant="outlined" type='number' fullWidth required defaultValue={lesson?.number}
                  onChange={(e) => setLesson({ ...lesson, number: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Tema da aula" variant="outlined" type='text' fullWidth required
                  defaultValue={lesson?.theme}
                  onChange={(e) => setLesson({ ...lesson, theme: e.target.value })}
                />
              </Box>
              <Box>
                <TextField id="outlined-basic" label="Avatar (Imagem de capa)" variant="outlined" type='text' fullWidth
                  defaultValue={lesson?.avatar}
                  onChange={(e) => setLesson({ ...lesson, avatar: e.target.value })}
                />
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
              >
                <Box
                  display='flex'
                  justifyContent='space-between'
                  alignItems='center'
                  flexWrap='wrap'
                >
                  <TextField id="explanation" label="Explicação" variant="outlined" type='text'
                    helperText="ATENÇÃO: antes do texto inserir p** Para parágrafos, t** Para textos, h** Titulo pequeno, s** para subtitulos e b** para texto tipo botões. Ex. p**Hoje falamos ..., b**Hi"
                    onKeyDown={(e) => e.key === 'Enter' ? handleInsertItem('explanation', 'explanation', e) : ''}
                    sx={{ width: '80%' }}
                  />
                  <Button
                    onClick={(e) => handleInsertItem('explanation', 'explanation', e)}
                  >
                    ADD
                  </Button>
                  <Box sx={{ width: '100%', overflowX: 'auto', padding: 2 }}>

                    {
                      lesson?.explanation?.map((r, i) => (
                        createChip(r, 'explanation')
                      ))
                    }
                  </Box>
                </Box>
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
                flexWrap='wrap'
              >
                <TextField id="vocabulary" label="Vocabulário" variant="outlined" type='text' onKeyDown={(e) => e.key === 'Enter' ? handleInsertItem('vocabulary', 'vocabulary', e) : ''}
                  sx={{ width: '80%' }}
                />
                <Button
                  onClick={(e) => handleInsertItem('vocabulary', 'vocabulary', e)}
                >
                  ADD
                </Button>
                <Box sx={{ width: '100%', overflowX: 'auto', padding: 2 }}>

                  {
                    lesson?.vocabulary?.map((r, i) => (
                      createChip(r, 'vocabulary')
                    ))
                  }
                </Box>
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
              >
                <Box
                  display='flex'
                  justifyContent='space-between'
                  alignItems='center'
                  flexWrap='wrap'
                >
                  <TextField id="image" label="Imagens (Nome da imagem.webp" variant="outlined" type='text'
                    onKeyDown={(e) => e.key === 'Enter' ? handleInsertItem('image', 'image', e) : ''}
                    sx={{ width: '80%' }}
                  />
                  <Button
                    onClick={(e) => handleInsertItem('image', 'image', e)}
                  >
                    ADD
                  </Button>
                  <Box sx={{ width: '100%', overflowX: 'auto', padding: 2 }}>

                    {
                      lesson?.image?.map((r, i) => (
                        createChip(r, 'image')
                      ))
                    }
                  </Box>
                </Box>
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
              >
                <Box
                  display='flex'
                  justifyContent='space-between'
                  alignItems='center'
                  flexWrap='wrap'
                >
                  <TextField id="audio" label="audio (Nome do audio.mp3" variant="outlined" type='text' onKeyDown={(e) => e.key === 'Enter' ? handleInsertItem('audio', 'audio', e) : ''}
                    sx={{ width: '80%' }}
                  />
                  <Button
                    onClick={(e) => handleInsertItem('audio', 'audio', e)}
                  >
                    ADD
                  </Button>
                  <Box sx={{ width: '100%', overflowX: 'auto', padding: 2 }}>

                    {
                      lesson?.audio?.map((r, i) => (
                        createChip(r, 'audio')
                      ))
                    }
                  </Box>
                </Box>
              </Box>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
              >
                <Switch
                  checked={lesson?.status}
                  onChange={(e) => setLesson({ ...lesson, status: e.target.checked })}
                />
                <Typography>{lesson?.status ? 'Visível' : 'Oculto'}</Typography>
              </Box>

            </Box>
            <Box textAlign='center' marginY={4}>
              <Button variant='text' color='error' type='reset' onClick={handleClose}>Cancelar</Button>
              <Button variant='contained' type='submit'>{lesson?._id ? 'Alterar' : 'Cadastrar'}</Button>
            </Box>
          </form>
        </Box>
      </Modal >
    </Box >
  )
}

export default ClassroomAdmin