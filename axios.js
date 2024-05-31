import axios from 'axios';
const axiosInstance = axios.create({
    baseURL: `/api`, // URL base da sua API
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Cache: "no-cache",
      },
    //   withCredentials: true, 
      timeout: 10000
});

export default axiosInstance;