import axios from 'axios';
import type {
  User, Request, RequestDemographics, CatalogData,
  RequestAccessItem, RequestNotification, PreviewDiff,
  AccessType, AccessAction,
} from '@/types';

const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const client = axios.create({ baseURL: BASE });

// Users
export const usersApi = {
  list: () => client.get<User[]>('/users').then((r) => r.data),
  search: (q: string) => client.get<User[]>('/users/search', { params: { q } }).then((r) => r.data),
  get: (id: string) => client.get<User>(`/users/${id}`).then((r) => r.data),
  create: (data: Partial<User>) => client.post<User>('/users', data).then((r) => r.data),
  update: (id: string, data: Partial<User>) => client.put<User>(`/users/${id}`, data).then((r) => r.data),
  deactivate: (id: string) => client.delete(`/users/${id}`).then((r) => r.data),
};

// Requests
export const requestsApi = {
  list: () => client.get<Request[]>('/requests').then((r) => r.data),
  get: (id: string) => client.get<Request>(`/requests/${id}`).then((r) => r.data),
  create: (data: { requestType: string; userId?: string }) =>
    client.post<Request>('/requests', data).then((r) => r.data),
  submit: (id: string) => client.post<Request>(`/requests/${id}/submit`).then((r) => r.data),
  delete: (id: string) => client.delete(`/requests/${id}`).then((r) => r.data),
};

// Demographics
export const demographicsApi = {
  get: (requestId: string) =>
    client.get<RequestDemographics>(`/requests/${requestId}/demographics`).then((r) => r.data),
  upsert: (requestId: string, data: Partial<RequestDemographics>) =>
    client.put<RequestDemographics>(`/requests/${requestId}/demographics`, data).then((r) => r.data),
};

// Catalog
export const catalogApi = {
  getAll: () => client.get<CatalogData>('/catalog').then((r) => r.data),
};

// Access
export const accessApi = {
  get: (requestId: string) =>
    client.get<RequestAccessItem[]>(`/requests/${requestId}/access`).then((r) => r.data),
  set: (requestId: string, items: { accessType: AccessType; action: AccessAction; itemId: string }[]) =>
    client.put<RequestAccessItem[]>(`/requests/${requestId}/access`, { items }).then((r) => r.data),
  removeItem: (requestId: string, itemId: string) =>
    client.delete(`/requests/${requestId}/access/${itemId}`).then((r) => r.data),
};

// Notifications
export const notificationsApi = {
  get: (requestId: string) =>
    client.get<RequestNotification[]>(`/requests/${requestId}/notifications`).then((r) => r.data),
  setAll: (requestId: string, recipients: { email: string; name?: string }[]) =>
    client.put<RequestNotification[]>(`/requests/${requestId}/notifications`, recipients).then((r) => r.data),
};

// Preview
export const previewApi = {
  get: (requestId: string) =>
    client.get<PreviewDiff>(`/requests/${requestId}/preview`).then((r) => r.data),
};

// Audit
export const auditApi = {
  getForRequest: (requestId: string) =>
    client.get(`/audit/requests/${requestId}`).then((r) => r.data),
  getForUser: (userId: string) =>
    client.get(`/audit/users/${userId}`).then((r) => r.data),
};
