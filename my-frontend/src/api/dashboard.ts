import api from './axios';

export const getSummary = () => api.get('/dashboard/summary');
export const getTasksByStatus = () => api.get('/dashboard/tasks-status');
export const getRecentTasks = () => api.get('/dashboard/recent-tasks');
export const getRecentProjects = () => api.get('/dashboard/recent-projects');
