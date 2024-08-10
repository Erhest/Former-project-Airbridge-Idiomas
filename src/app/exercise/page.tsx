"use client"
import EndingScreen from "@/components/ending/page";
import ExerciseWords from "@/components/exercise/words";
import OpeningScreen from "@/components/opening/page";
import TextExercise from "@/components/exercise/textExercise";
import { Box, Button, Typography, Snackbar, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axiosInstance from "../../../axios";

//component

interface Item {
  title: string
  words: string[]
  correct: string[]
  img?: string | null
  audio?: string | null
  type: 1 | 2
}

interface ExerciseProps {
  exercise: Item;
}

interface PageProps {
  params: { slug: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export default function Exercise({ params, searchParams }: PageProps) {
  const router = useRouter()
  const course = '667410f8a557fa2dad807aef'
  const { language, module } = searchParams
  const [indice, setIndice] = useState(0)
  // const [exercises, setExercises] = useState<Item[]>([
  //   {
  //     title: 'Carro',
  //     words: ['bike', 'motor', 'house', 'test', 'car'],
  //     correct: ['car'],
  //     img: null,
  //     audio: null,
  //     type: 1,
  //   },
  //   {
  //     title: 'Casa',
  //     words: ['bike', 'motor', 'house', 'test', 'car'],
  //     correct: ['house'],
  //     img: null,
  //     audio: null,
  //     type: 2,
  //   },
  //   {
  //     title: 'Moto',
  //     words: ['bike', 'motor', 'house', 'test', 'car'],
  //     correct: ['bike'],
  //     img: null,
  //     audio: null,
  //     type: 2,
  //   },
  //   {
  //     title: 'Veja a imagem e escolha a opção que melhor descreve ela',
  //     words: ['soccer', 'tv', 'guitar', 'brain', 'test'],
  //     correct: ['soccer'],
  //     img: 'https://airbridge.com.br/img/item1.jpg',
  //     audio: null,
  //     type: 1,
  //   },
  //   {
  //     title: 'Ouça o áudio e selecione a palavra dita correta',
  //     words: ['Pardon', 'test', 'ball', 'doll', 'pen'],
  //     correct: ['pardon'],
  //     img: null,
  //     audio: 'https://airbridge.com.br/audios/Pardon.mp3',
  //     type: 2,
  //   },
  //   {
  //     title: 'Ouça o áudio e selecione a palavra dita correta',
  //     words: ['Pardon', 'test', 'ball', 'doll', 'pen'],
  //     correct: ['pardon'],
  //     img: null,
  //     audio: 'https://airbridge.com.br/audios/Pardon.mp3',
  //     type: 2,
  //   },
  // ])
  const [exercises, setExercises] = useState<Item[]>([])
  const [error, setError] = useState(false)
  const [correct, setCorrect] = useState(false)
  const [lives, setLives] = useState(3)
  const [showOpeningScreen, setShowOpeningScreen] = useState(true)
  const [showEndingScreen, setShowEndingScreen] = useState(false)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [timer, setTimer] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState("")
  const [translation, setTranslation] = useState("")
  const [snackbarOpen, setSnackbarOpen] = useState<Object>({status: false, message: ''})
  const [dictionary, setDictionary] = useState<{ [key: string]: string }>({})
  const [loading, setLoading] = useState(true)

  const exercise = exercises[indice]

  // const wordsToAdd: string[] = exercises.reduce((accumulator: string[], exercise: Item) => {
  //   return [...accumulator, ...exercise.words]
  // }, []).filter((word, index, self) => self.indexOf(word) === index)

  // wordsToAdd.forEach((word: string) => {
  //   if (!dictionary[word]) {
  //     dictionary[word] = ""
  //   }
  // })

  // useEffect(() => {
  //   setError(false)
  //   setCorrect(false)
  //   setAudioPlaying(false)
  // }, [indice])

  useEffect(() => {
    getExercises()
  }, [])

  // useEffect(() => {
  //   if (exercise.audio) {
  //     setAudioPlaying(true)
  //   }
  // }, [exercise])

  const handleContinue = () => {
    setShowOpeningScreen(false)
  }

  const handleBook = () => {
    router.push("../book/page")
  }

  const handleVideo = () => {
    router.push("../video/page")
  }

  const handleNextQuestion = () => {
    if (indice < exercises.length - 1) {
      setIndice(indice + 1)
    } else {
      setShowEndingScreen(true)
    }
  }

  const handleAnswer = (answer: string) => {
    if (exercise.correct.includes(answer)) {
      setCorrect(true)
    } else {
      setError(true)
      setLives(lives - 1)
      if (lives === 1) {
        router.push('/?menu=1')
      }
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`
  }

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (!showOpeningScreen && !showEndingScreen) {
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [showOpeningScreen, showEndingScreen])

  // useEffect(() => {
  //   if (exercise.audio && audioPlaying) {
  //     const audioElement = new Audio(exercise.audio)
  //     audioElement.playbackRate = playbackRate
  //     audioElement.play()
  //     audioElement.addEventListener('ended', () => setAudioPlaying(false))
  //   }
  // }, [exercise.audio, audioPlaying, playbackRate])

  const playAudio = (rate: number) => {
    setPlaybackRate(rate)
    setAudioPlaying(true)
  }

  const handleSnackbarClose = () => {
    setSnackbarOpen({status: false, message: ''})
  }

  const handleSubmit = () => {
    const normalizedInput = removeAcento(inputValue)
    const translation = dictionary[normalizedInput]
    if (translation) {
      setTranslation(translation)
    } else {
      setSnackbarOpen(true)
    }
  }

  const removeAcento = (text: string) => {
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

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  }

  const handleRestart = () => {
    setShowEndingScreen(false);
    setIndice(0);
  }

  const handleHome = () => {
    router.push("/");
  }

  const addWordToDictionary = (word: string, translation: string) => {
    setDictionary(prevDictionary => ({
      ...prevDictionary,
      [word]: translation
    }))
  }

  const translateWord = (word: string) => {
    const translation = dictionary[word.toLowerCase()];
    if (translation) {
      setTranslation(translation);
    } else {
      setSnackbarOpen(true);
    }
  }

  const handleWordClick = (word: string) => {
    translateWord(word)
    console.log(`Palavra clicada: ${word}`)
    setSnackbarOpen(true)
  }

  const getExercises = async () => {
    try {
      setLoading(true)
      const body = {
        course: course,
        module: module,
        status: true,
        limit: 12
      }
      const response = await axiosInstance.post(`/exercise/do-exercise`, body)
      console.log(response.data)
      setExercises(response.data)
      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  const handleToRespond = (e: Event, value: String) => {
    console.log(e.type)
    let response = ''
    if (e.type == 'keydown') {
      response = e.target.value
      e.target.value = ''
    } else if (e.type == 'click') {
      response = value.trim()
    }
    console.log(response)
    if (exercise.response.filter((item) => removeAcento(item) == removeAcento(response)).length > 0) {
      setSnackbarOpen({status: true, message: "Acertou"})
    } else {
      setSnackbarOpen({status: true, message: "Errou"})
    }
    if (indice == exercises.length)
      setShowEndingScreen(true)
    else if (indice < exercises.length)
      setIndice(indice + 1)
  }

  if (loading || timer == 0) {
    return <OpeningScreen onContinue={handleContinue} onBook={handleBook} onVideo={handleVideo} options={[1, 2, 3]} />
  } else if (exercises?.length < 1) {
    return <Typography>Nenhum exercício no momento</Typography>
  } 
  if (showEndingScreen || !exercise) {
    console.log("aqui")
    return <EndingScreen onRestart={handleHome} timer={timer} lives={lives} />
  }
  return (
    <Box sx={{
      width: '100vw', height: '100vh', overflow: "hidden",
      padding: '20px', backgroundColor: '#003974', color: '#fff', borderRadius: '8px'
    }}>
      {
        exercise &&
        <Box>
          {/* <Typography>Exercise ID: {exercise._id}</Typography>
          <Typography>Module: {exercise.module}</Typography>
          <Typography>Theme: {exercise.theme}</Typography>
          <Typography>Prova: {exercise.test ? 'Sim' : 'Não, apenas exercício.'}</Typography>
          <Typography>Personagem: {exercise.character}</Typography> */}

          <Box>
            <Typography variant="h4" textAlign='center'>{exercise.question}</Typography>
            <Box
              sx={{
                width: '80%', margin: 'auto', marginY: 5,
                display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: 2
              }}
            >
              {
                exercise.optionsButton.map((options, i) => (
                  <Button key={i} variant="outlined" onClick={(e) => handleToRespond(e, options)}>{options}</Button>
                ))
              }
              <Button variant="outlined" onClick={(e) => handleToRespond(e, exercise.response[0])}>{exercise.response[0]}</Button>
            </Box>

            <Box
              sx={{
                width: '80%', margin: 'auto', marginY: 5
              }}
            >
              <TextField label='Response' fullWidth
                sx={{
                  bgcolor: 'lightgray', borderRadius: '0.5em'
                }}
                onKeyDown={(e) => e.key === 'Enter' ? handleToRespond(e) : ''}
              />
            </Box>
          </Box>
        </Box>
      }

      {/*       
      <Box>
        <Box>
          {exercise.img && (
            <img src={exercise.img} alt="Imagem" width={200} height="auto" />
          )}
          {exercise.audio && (
            <Box sx={{ position: 'relative', zIndex: 2 }}>
              <Button sx={{ position: 'relative', zIndex: 2, backgroundColor: '#FF6F00', color: '#fff' }} onClick={() => playAudio(1)}>Play Normal</Button>
              <Button sx={{ position: 'relative', zIndex: 2, backgroundColor: '#FF6F00', color: '#fff' }} onClick={() => playAudio(1.5)}>Play 1.5x</Button>
              {audioPlaying && (
                <audio controls>
                  <source src={exercise.audio} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              )}
            </Box>
          )}
          <Button sx={{ zIndex: 2, backgroundColor: '#FF6F00', color: '#fff' }} onClick={() => router.push('/?menu=1')}>Go Back</Button>
          <Typography>{language}</Typography>
          <Typography>{module}</Typography>
          {exercise.type === 1 ? (
            <ExerciseWords item={exercise} onAnswer={handleAnswer} />
          ) : (
            <>
              <Typography>{exercise.title}</Typography>
              <TextExercise correctAnswer={exercise.correct[0]} onAnswer={handleAnswer} />
            </>
          )}
          <Box>
            {exercise.words.map((word, index) => (
              <Button key={index} onClick={() => handleWordClick(word)} sx={{ backgroundColor: '#FF6F00', color: '#fff', margin: '5px' }}>{word}</Button>
            ))}
          </Box>
        </Box>
        {(error || correct) && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '98.7%',
              backgroundColor: error ? '#E64A19' : '#388E3C',
              color: 'white',
              textAlign: 'center',
              padding: '10px',
              zIndex: 1,
              margin: 'auto'
            }}
          >
            {error && <Typography variant="h6">Você errou! A resposta certa é {exercise.correct}</Typography>}
            {correct && <Typography variant="h6">Você acertou!</Typography>}
            <Button variant="contained" onClick={handleNextQuestion}>Próximo</Button>
          </Box>
        )}
        <Box sx={{ position: 'absolute', top: 0, left: 0, width: '90%', p: 2 }}>
          <Typography variant="h6" align="center">Progresso: {indice + 1}/{exercises.length}</Typography>
          <Typography variant="h6" align="center">Vidas: {lives}</Typography>
          <Typography variant="h6" align="center">Tempo decorrido: {formatTime(timer)}</Typography>
        </Box>
      </Box> */}

      <Snackbar
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        open={snackbarOpen.status}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        message={snackbarOpen.message}
      />
    </Box>
  )
}