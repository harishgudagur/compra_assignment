import axios from 'axios';

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? 'https://compra-assignment-x3zx.onrender.com/api' : '/api');
const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: { 'Content-Type': 'application/json' }
});

export async function postChatMessage(message, layout, history) {
  try {
    const response = await apiClient.post('/chat', {
      message,
      layout,
      history
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message || 'Server error');
  }
}
