// src/pages/AdminPage.tsx
import React, { useState } from 'react'
import { Box, Typography, Button, TextField, Grid } from '@mui/material'
import axios from 'axios'
import { useExerciseChallenge } from '../../../contexts/ExercicioChallengeContext'

const AddExercicio: React.FC = () => {
  const { addExercise, addChallenge } = useExerciseChallenge()

  const [exerciseData, setExerciseData] = useState({
    course: '667410f8a557fa2dad807aef',
    question: [''],
    response: [''],
    optionsButton: [''],
    image: '',
    audio: '',
    character: '',
    module: '',
    theme: '',
    test: false,
  })

  const [challengeData, setChallengeData] = useState({
    visibleIn: new Date(),
    question: [''],
    response: [''],
    image: [''],
    video: [''],
    audio: [''],
    character: '',
    points: 0,
    timer: 0,
  })

  const handleCreateExercise = async () => {
    try {
      const response = await axios.post('https://api.seudominio.com/admin/create-exercise', exerciseData)
      console.log(response.data)
      addExercise(exerciseData) // Adiciona localmente
    } catch (error) {
      console.error(error)
    }
  }

  const handleCreateChallenge = async () => {
    try {
      const response = await axios.post('https://api.seudominio.com/admin/create-challenge', challengeData)
      console.log(response.data)
      addChallenge(challengeData) // Adiciona localmente
    } catch (error) {
      console.error(error)
    }
  }

  const handleExerciseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExerciseData({
      ...exerciseData,
      [e.target.name]: e.target.value,
    })
  }

  const handleChallengeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChallengeData({
      ...challengeData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <Box sx={{ padding: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box sx={{ padding: 2, backgroundColor: '#3b3f70', borderRadius: 1 }}>
            <Typography variant="h5" gutterBottom>
              Create Exercise
            </Typography>
            <TextField
              fullWidth
              margin="normal"
              label="Course"
              name="course"
              value={exerciseData.course}
              onChange={handleExerciseChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Question"
              name="question"
              value={exerciseData.question[0]}
              onChange={(e) => handleExerciseChange({ target: { name: 'question', value: [e.target.value] } } as any)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Response"
              name="response"
              value={exerciseData.response[0]}
              onChange={(e) => handleExerciseChange({ target: { name: 'response', value: [e.target.value] } } as any)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Options Button"
              name="optionsButton"
              value={exerciseData.optionsButton.join(', ')}
              onChange={(e) => handleExerciseChange({ target: { name: 'optionsButton', value: e.target.value.split(', ') } } as any)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Image"
              name="image"
              value={exerciseData.image}
              onChange={handleExerciseChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Audio"
              name="audio"
              value={exerciseData.audio}
              onChange={handleExerciseChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Character"
              name="character"
              value={exerciseData.character}
              onChange={handleExerciseChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Module"
              name="module"
              value={exerciseData.module}
              onChange={handleExerciseChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Theme"
              name="theme"
              value={exerciseData.theme}
              onChange={handleExerciseChange}
            />
            <Button variant="contained" color="primary" onClick={handleCreateExercise} fullWidth>
              Create Exercise
            </Button>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box sx={{ padding: 2, backgroundColor: '#3b3f70', borderRadius: 1 }}>
            <Typography variant="h5" gutterBottom>
              Create Challenge
            </Typography>
            <TextField
              fullWidth
              margin="normal"
              label="Visible In"
              name="visibleIn"
              type="datetime-local"
              value={challengeData.visibleIn.toISOString().slice(0, 16)}
              onChange={(e) => setChallengeData({ ...challengeData, visibleIn: new Date(e.target.value) })}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Question"
              name="question"
              value={challengeData.question[0]}
              onChange={(e) => handleChallengeChange({ target: { name: 'question', value: [e.target.value] } } as any)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Response"
              name="response"
              value={challengeData.response.join(', ')}
              onChange={(e) => handleChallengeChange({ target: { name: 'response', value: e.target.value.split(', ') } } as any)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Image"
              name="image"
              value={challengeData.image.join(', ')}
              onChange={(e) => handleChallengeChange({ target: { name: 'image', value: e.target.value.split(', ') } } as any)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Video"
              name="video"
              value={challengeData.video.join(', ')}
              onChange={(e) => handleChallengeChange({ target: { name: 'video', value: e.target.value.split(', ') } } as any)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Audio"
              name="audio"
              value={challengeData.audio.join(', ')}
              onChange={(e) => handleChallengeChange({ target: { name: 'audio', value: e.target.value.split(', ') } } as any)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Character"
              name="character"
              value={challengeData.character}
              onChange={handleChallengeChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Points"
              name="points"
              type="number"
              value={challengeData.points}
              onChange={handleChallengeChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Timer (seconds)"
              name="timer"
              type="number"
              value={challengeData.timer}
              onChange={handleChallengeChange}
            />
            <Button variant="contained" color="primary" onClick={handleCreateChallenge} fullWidth>
              Create Challenge
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}

export default AddExercicio