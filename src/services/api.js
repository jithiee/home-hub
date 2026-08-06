import axios from 'axios';

// export const API_URL = 'http://localhost:4000';
export const API_URL = 'https://home-json-server-3zpb.onrender.com';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export default api;



