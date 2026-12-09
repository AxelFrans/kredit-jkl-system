import axios from "axios";
import { API_URL } from "../../url";
import { getStoredData, saveStoredData } from "../storage";

const getAuthHeaders = () => {
  const token = sessionStorage.getItem('auth');
  return token ? { Authorization: `Basic ${token}` } : {};
};

export const saveApproval = async (id, approvalData) => {
  try {
    const { data } = await axios.post(`${API_URL}/api/pengajuan/${id}/approval`, approvalData, {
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
  const index = items.findIndex((item) => item.id === Number(id));
  if (index !== -1) {
    const newStatus = approvalData.keputusan === 'APPROVE' ? 'APPROVED' : 'REJECTED';
    items[index] = {
      ...items[index],
      status: newStatus,
      approvalHistory: [
        ...(items[index].approvalHistory || []),
        {
          ...approvalData,
          createdAt: new Date().toISOString()
        }
      ]
    };
    saveStoredData(items);
    return items[index];
  }
  throw new Error('Data pengajuan tidak ditemukan');
};

export const fetchApprovalHistory = async (id) => {
  try {
    const { data } = await axios.get(`${API_URL}/api/pengajuan/${id}/history`, {
      headers: getAuthHeaders(),
      timeout: 4000
    });
    if (data && data.data) {
      return data.data;
    }
  } catch (err) {
    console.warn("Backend API tidak dapat dijangkau:", err.message);
  }

  const items = getStoredData();
  const found = items.find((item) => item.id === Number(id));
  return found ? (found.approvalHistory || []) : [];
};
