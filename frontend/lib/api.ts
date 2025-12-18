import { Contact, ContactPayload, PaginatedContacts } from '../types/contact';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message = errorBody.message || 'Request failed';
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

type FetchContactsParams = {
  search?: string;
  page?: number;
  pageSize?: number;
};

export function fetchContacts(params?: FetchContactsParams) {
  const query = new URLSearchParams();

  if (params?.search) {
    query.set('q', params.search);
  }
  if (params?.page) {
    query.set('page', String(params.page));
  }
  if (params?.pageSize) {
    query.set('pageSize', String(params.pageSize));
  }

  const suffix = query.toString() ? `?${query.toString()}` : '';
  return request<PaginatedContacts>(`/contacts${suffix}`);
}

export function fetchContact(id: number) {
  return request<Contact>(`/contacts/${id}`);
}

export function createContact(payload: ContactPayload) {
  return request<Contact>(`/contacts`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateContact(id: number, payload: ContactPayload) {
  return request<Contact>(`/contacts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteContact(id: number) {
  return request<void>(`/contacts/${id}`, {
    method: 'DELETE',
  });
}
