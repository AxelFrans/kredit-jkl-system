import axios from "axios";
import { API_URL } from "../../url";

export const postRegistration = async (payload) => {
  const { data } = await axios.post(`${API_URL}/api/auth/register`, payload);
  return data;
};
