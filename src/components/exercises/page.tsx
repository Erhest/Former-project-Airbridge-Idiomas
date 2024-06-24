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

  const httpRequest = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/exercise/list-exercise/${course}`)
      console.log(response)
      setExercises(response.data)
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
          gridTemplateColumns: "repeat(6, 1fr)", // Adjust the number of columns as needed
          gap: 4,
        }}
      >
        {exercises?.map((c, i) => (
          <Button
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