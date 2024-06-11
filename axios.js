import axios from 'axios';

// Função para obter o valor de um cookie pelo nome
const getCookie = (name) => {
  const cookieName = name + "=";
  const decodedCookie = decodeURIComponent(document.cookie);
  const cookieArray = decodedCookie.split(';');
  for (let i = 0; i < cookieArray.length; i++) {
    let cookie = cookieArray[i].trim(); // Remove espaços extras
    if (cookie.indexOf(cookieName) == 0) {
      return cookie.substring(cookieName.length, cookie.length);
    }
  }
  return null;
}


// Cria uma instância do Axios configurada com o token de autorização
const axiosInstance = axios.create({
  baseURL: '/api', // URL base da sua API
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Cache: 'no-cache',
    Authorization: `Bearer ${getCookie('airbridgeuser')}`, // Inclui o token no header Authorization
  },
  timeout: 5000, // Tempo limite para requisições
  // withCredentials: true, // Uncomment if you need to send cookies with CORS requests
});

export default axiosInstance;
