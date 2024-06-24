import { Box, Button, Chip, FormControl, InputLabel, MenuItem, Modal, Select, TextField, Typography } from '@mui/material'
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

const ClassroomAdmin = () => {
  const [loading, setLoading] = useState<Boolean>(true)
  const [courses, setCourses] = useState<Array>([])
  const [classroom, setClassroom] = useState<Object>({})
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  useEffect(() => {
    httpRequestCourse()

    return () => {

    }
  }, [])

  const handleDelete = () => {
    console.log('text')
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

  if (loading)
    return <Typography>Loading. . .</Typography>

  console.log(courses)
  return (
    <Box>
      <Button>Inserir aula do curso</Button>
      <Button onClick={handleOpen}>Open modal</Button>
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
                  value={courses[0]._id}
                  label="Age"
                  onChange={(e) => setClassroom({ ...classroom, course: e.target.value })}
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
                  value={courses[0].modules[0].code}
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
                } */}
              </Box>


            </form>
          </Box>
          <Box textAlign='center' marginY={4}>
            <Button variant='text' color='error' onClick={handleClose}>Cancelar</Button>
            <Button variant='contained' onClick={handleCreateClasrrom}>Cadastrar</Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  )
}

export default ClassroomAdmin