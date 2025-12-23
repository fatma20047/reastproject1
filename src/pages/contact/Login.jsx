import { Box, Button, TextField, Typography } from '@mui/material'
import axios from 'axios'
import { useForm } from 'react-hook-form'

export default function Login() {
  const { register, handleSubmit } = useForm()

  const loginForm =async (values) =>{
    console.log(values);
    try{
      const response = await axios.post('http://knowledgeshop.runasp.net/api/Auth/Account/Login',values)
      console.log(response);
    }catch(err){
      console.log(err);
    }
  }

  return (
    <Box className="login-form">
      <Typography variant="h1" sx={{textAlign:'center'}}>login</Typography>

      <Box  component="form" onSubmit={handleSubmit(loginForm)}
      sx={{display:'flex', 
        gap: 3, 
        flexDirection: "column",
        alignItems: "center",
}}>
        <TextField {...register("email")} label="Email" fullWidth variant="standard" />
        <TextField {...register("password")} label="Password" fullWidth variant="standard" />
        <Button type="submit" variant="contained">Login</Button>
      </Box>
    </Box>
  )
}
