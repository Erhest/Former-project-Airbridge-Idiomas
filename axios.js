'use client'
import React, { useState } from 'react';
import axios from 'axios';
import Service from '@/services/Service';

// Cria uma instância do Axios configurada com o token de autorização
const axiosInstance = axios.create({
  baseURL: '/api', // URL base da sua API
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Cache: 'no-cache',
    Authorization: `Bearer ${Service.getCookie('airbridgeuser')}`, // Inclui o token no header Authorization
  },
  timeout: 5000, // Tempo limite para requisições
  // withCredentials: true, // Uncomment if you need to send cookies with CORS requests
});

export default axiosInstance;
