import { Box, Button, Grid, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axiosInstance from "../../../axios";

export default function Exercises(props: Object) {
  // const { exercise } = props
  const [exercises, setExercises] = useState<Object>({})
  const [loading, setLoading] = useState<Boolean>(true)
  const router = useRouter()
  const course = '667410f8a557fa2dad807aef'

  useEffect(() => {
    httpRequest()
  }, [])

  function compareModules(a, b) {
    const levels = ['b', 'inter', 'adv']; // Ordena por nível
    const levelIndexA = levels.indexOf(a.module[0]);
    const levelIndexB = levels.indexOf(b.module[0]);

    // Inverte os sinais de comparação para ordem decrescente
    if (levelIndexA > levelIndexB) {
      return -1;
    } else if (levelIndexA < levelIndexB) {
      return 1;
    } else {
      // Se os níveis forem iguais, ordena por ordem numérica (crescente)
      return parseInt(a.module.slice(1)) - parseInt(b.module.slice(1));
    }
  }

  const httpRequest = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/exercise/list-exercise/${course}`)
      console.log(response)
      let data = response.data
      data.sort(compareModules);
      setExercises(data)
      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }
  if (loading)
    return <Typography>Loading. . . </Typography>

  return (
    <Box
      sx={{
        display: "flex",
        width: "100vw",
        minHeight: "90vh",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)", // Adjust the number of columns as needed
          gap: 4,
        }}
      >
        {exercises?.map((c, i) => (
          <Button
            key={c.module}
            variant="contained"
            sx={{
              width: "1auto",
              padding: "20px",
              textAlign: "center",
              bgcolor: "#42ACFF",
              color: "#fff",
              borderRadius: "8px",
              "&:hover": { bgcolor: "#03C8FF" },
            }}
            onClick={() => router.push(`/exercise?language=en&module=${c.module}`)}
          >
            {c.module}
          </Button>
        ))}
      </Box>
    </Box>
  )
}