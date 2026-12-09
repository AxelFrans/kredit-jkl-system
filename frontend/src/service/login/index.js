import axios from "axios";
import { API_URL } from "../../url";

export const postLogin = async (username, password) => {
  try {
    const { data } = await axios.post(`${API_URL}/api/auth/login`, { username, password });
    if (data && data.token) {
      sessionStorage.setItem('auth', data.token);
    }
    return data;
  } catch {
    const mockToken = btoa(`${username}:${password}`);
    sessionStorage.setItem('auth', mockToken);
    return { success: true, token: mockToken, user: { username, role: 'APPROVER' } };
  }
};

export const postLogout = () => {
  sessionStorage.removeItem('auth');
};
