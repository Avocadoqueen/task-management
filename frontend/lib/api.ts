import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Task {
  _id?: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  assignedTo?: string;
  createdBy?: string;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export const taskApi = {
  getAll: async () => {
    const response = await api.get<Task[]>('/tasks');
    return response.data;
  },
  
  getById: async (id: string) => {
    const response = await api.get<Task>(`/tasks/${id}`);
    return response.data;
  },
  
  create: async (task: Omit<Task, '_id' | 'createdAt' | 'updatedAt'>) => {
    const response = await api.post<Task>('/tasks', task);
    return response.data;
  },
  
  update: async (id: string, task: Partial<Task>) => {
    const response = await api.put<Task>(`/tasks/${id}`, task);
    return response.data;
  },
  
  delete: async (id: string) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },
};

export default api;

