// src/api/setupApi.ts
import api from "./axios";

export const updateUser = (userId: string, payload: unknown) =>
  api.patch(`/users/${userId}`, payload);

export const createProject = (payload: unknown) =>
  api.post(`/projects`, payload);

export const addTaskTypes = (projectId: string, types: string[]) =>
  api.post(`/projects/${projectId}/task-types`, { types });

export const addStatuses = (projectId: string, statuses: string[]) =>
  api.post(`/projects/${projectId}/statuses`, { statuses });

export const updateProjectView = (projectId: string, view: string) =>
  api.patch(`/projects/${projectId}/view`, { view });

export const inviteMembers = (projectId: string, emails: string[]) =>
  api.post(`/projects/${projectId}/invite`, { emails });

export const updateUserTools = (userId: string, tools: string[]) =>
  api.patch(`/users/${userId}`, { toolsUsed: tools });
