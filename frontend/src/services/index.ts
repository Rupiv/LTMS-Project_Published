import api from './api';
import { AxiosResponse } from 'axios';

// Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role?: string;
  password: string;
  confirmPassword: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  profileImage?: string;
  kycStatus?: string;
}

export interface Program {
  id: string;
  title: string;
  type: 'Online' | 'Offline' | 'Blended';
  duration: number;
  level?: string;
  skills?: string[];
  objectives?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface Batch {
  id: string;
  name: string;
  programId: string;
  trainerId: string;
  startDate: Date;
  endDate: Date;
  capacity?: number;
}

// Auth Service
export const authService = {
  register: (data: RegisterData): Promise<AxiosResponse> => api.post('/auth/register', data),
  login: (credentials: LoginCredentials): Promise<AxiosResponse> => api.post('/auth/login', credentials),
  getProfile: (): Promise<AxiosResponse<{ user: User }>> => api.get('/auth/profile'),
  updateProfile: (data: Partial<User>): Promise<AxiosResponse> => api.put('/auth/profile', data),
  updatePassword: (data: { currentPassword: string; newPassword: string }): Promise<AxiosResponse> => api.put('/auth/password', data),
  logout: (): void => {
    localStorage.removeItem('token');
  },
};

// User Service
export const userService = {
  getAllUsers: (params?: any): Promise<AxiosResponse<{ users: User[] }>> => api.get('/users', { params }),
  getUserById: (id: string): Promise<AxiosResponse<{ user: User }>> => api.get(`/users/${id}`),
  updateUser: (id: string, data: Partial<User>): Promise<AxiosResponse> => api.put(`/users/${id}`, data),
  deleteUser: (id: string): Promise<AxiosResponse> => api.delete(`/users/${id}`),
  getTrainers: (): Promise<AxiosResponse<{ trainers: User[] }>> => api.get('/users/trainers'),
  updateKYC: (data: any): Promise<AxiosResponse> => api.put('/users/kyc/update', data),
};

// Program Service
export const programService = {
  createProgram: (data: Partial<Program>): Promise<AxiosResponse> => api.post('/programs', data),
  getAllPrograms: (params?: any): Promise<AxiosResponse<{ programs: Program[] }>> => api.get('/programs', { params }),
  getProgramById: (id: string): Promise<AxiosResponse<{ program: Program }>> => api.get(`/programs/${id}`),
  updateProgram: (id: string, data: Partial<Program>): Promise<AxiosResponse> => api.put(`/programs/${id}`, data),
  deleteProgram: (id: string): Promise<AxiosResponse> => api.delete(`/programs/${id}`),
};

// Batch Service
export const batchService = {
  createBatch: (data: Partial<Batch>): Promise<AxiosResponse> => api.post('/batches', data),
  getAllBatches: (params?: any): Promise<AxiosResponse<{ batches: Batch[] }>> => api.get('/batches', { params }),
  getBatchById: (id: string): Promise<AxiosResponse<{ batch: Batch }>> => api.get(`/batches/${id}`),
  updateBatch: (id: string, data: Partial<Batch>): Promise<AxiosResponse> => api.put(`/batches/${id}`, data),
  deleteBatch: (id: string): Promise<AxiosResponse> => api.delete(`/batches/${id}`),
  addTraineeToBatch: (batchId: string, traineeId: string): Promise<AxiosResponse> => api.post(`/batches/${batchId}/trainees`, { traineeId }),
};

// Session Service
export const sessionService = {
  createSession: (data: any): Promise<AxiosResponse> => api.post('/sessions', data),
  getAllSessions: (params?: any): Promise<AxiosResponse> => api.get('/sessions', { params }),
  getSessionById: (id: string): Promise<AxiosResponse> => api.get(`/sessions/${id}`),
  updateSession: (id: string, data: any): Promise<AxiosResponse> => api.put(`/sessions/${id}`, data),
  deleteSession: (id: string): Promise<AxiosResponse> => api.delete(`/sessions/${id}`),
  markAttendance: (sessionId: string, traineeId: string, status: string): Promise<AxiosResponse> => 
    api.post(`/sessions/${sessionId}/attendance`, { traineeId, status }),
};

// Assessment Service
export const assessmentService = {
  createAssessment: (data: any): Promise<AxiosResponse> => api.post('/assessments', data),
  getAllAssessments: (params?: any): Promise<AxiosResponse> => api.get('/assessments', { params }),
  getAssessmentById: (id: string): Promise<AxiosResponse> => api.get(`/assessments/${id}`),
  submitAssessment: (id: string, data: any): Promise<AxiosResponse> => api.post(`/assessments/${id}/submit`, data),
  getResults: (params?: any): Promise<AxiosResponse> => api.get('/assessments/results', { params }),
};

// Feedback Service
export const feedbackService = {
  createFeedback: (data: any): Promise<AxiosResponse> => api.post('/feedbacks', data),
  getFeedback: (params?: any): Promise<AxiosResponse> => api.get('/feedbacks', { params }),
  getFeedbackById: (id: string): Promise<AxiosResponse> => api.get(`/feedbacks/${id}`),
};

// Certificate Service
export const certificateService = {
  generateCertificate: (traineeId: string): Promise<AxiosResponse> => api.post('/certificates/generate', { traineeId }),
  getCertificates: (params?: any): Promise<AxiosResponse> => api.get('/certificates', { params }),
  verifyCertificate: (certificateId: string): Promise<AxiosResponse> => api.get(`/certificates/${certificateId}/verify`),
};

// Reports Service
export const reportService = {
  getBatchReport: (batchId: string): Promise<AxiosResponse> => api.get(`/reports/batch/${batchId}`),
  getTrainerReport: (trainerId: string): Promise<AxiosResponse> => api.get(`/reports/trainer/${trainerId}`),
  getComplianceReport: (params?: any): Promise<AxiosResponse> => api.get('/reports/compliance', { params }),
  getAnalytics: (params?: any): Promise<AxiosResponse> => api.get('/reports/analytics', { params }),
};
