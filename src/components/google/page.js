import React from 'react'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

const page = () => {
    return (
        <GoogleLogin
            onSuccess={credentialResponse => {
                const decode = jwtDecode(credentialResponse.credential)
                console.log(decode)
            }}
            onError={() => {
                console.log('Login Failed');
            }}
            useOneTap
        />
  )
}

export default page


