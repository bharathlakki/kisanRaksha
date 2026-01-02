import { DiagnosisResult } from "../types";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const loginUser = async (mobile: string): Promise<{ id: number; mobile: string }> => {
  await delay(500);
  const user = { id: Date.now(), mobile };
  localStorage.setItem('kisan_user_data', JSON.stringify(user));
  return user;
};

export const fetchHistory = async (userId: number): Promise<DiagnosisResult[]> => {
  await delay(300);
  const data = localStorage.getItem(`kisan_history_${userId}`);
  return data ? JSON.parse(data) : [];
};

export const saveDiagnosis = async (userId: number, diagnosis: any): Promise<number> => {
  const history = await fetchHistory(userId);
  const id = Date.now();
  const newItem = { ...diagnosis, id, timestamp: new Date().toISOString() };
  const updated = [newItem, ...history];
  localStorage.setItem(`kisan_history_${userId}`, JSON.stringify(updated));
  return id;
};

export const deleteHistoryItem = async (userId: number, historyId: number): Promise<boolean> => {
  const history = await fetchHistory(userId);
  const updated = history.filter(h => h.id !== historyId);
  localStorage.setItem(`kisan_history_${userId}`, JSON.stringify(updated));
  return true;
};