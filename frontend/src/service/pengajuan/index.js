import axios from "axios";
import { API_URL } from "../../url";
import { getStoredData, saveStoredData } from "../storage";

const getAuthHeaders = () => {
  const token = sessionStorage.getItem('auth');
  return token ? { Authorization: `Basic ${token}` } : {};
};

export const fetchAllPengajuan = async (status) => {
  try {
    const params = {};
    if (status && status !== 'ALL') {
      params.status = status;
    }
    const { data } = await axios.get(`${API_URL}/api/pengajuan`, {
      headers: getAuthHeaders(),
      params,
      timeout: 4000
    });
    if (data && data.data) {
      return data.data;
    }
  } catch (err) {
    console.warn("Backend API tidak dapat dijangkau, menggunakan fallback storage:", err.message);
  }

  const items = getStoredData();
  if (!status || status === 'ALL') {
    return items;
  }
  return items.filter((item) => item.status === status);
};

export const fetchPengajuanById = async (id) => {
  try {
    const { data } = await axios.get(`${API_URL}/api/pengajuan/${id}`, {
      headers: getAuthHeaders(),
      timeout: 4000
    });
    if (data && data.data) {
      return data.data;
    }
  } catch (err) {
    console.warn("Backend API tidak dapat dijangkau, menggunakan fallback storage:", err.message);
  }

  const items = getStoredData();
  return items.find((item) => item.id === Number(id));
};

export const savePengajuan = async (payload) => {
  try {
    const { data } = await axios.post(`${API_URL}/api/pengajuan`, payload, {
      headers: getAuthHeaders(),
      timeout: 4000
    });
    if (data && data.data) {
      return data.data;
    }
  } catch (err) {
    console.warn("Backend API tidak dapat dijangkau, menggunakan fallback storage:", err.message);
  }

  const items = getStoredData();
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
  const newSubmission = {
    ...payload,
    id: Date.now(),
    nomorPengajuan: `CRD-${dateStr}-${randomStr}`,
    status: 'PENDING_APPROVAL',
    createdAt: new Date().toISOString()
  };

  const updated = [newSubmission, ...items];
  saveStoredData(updated);
  return newSubmission;
};
