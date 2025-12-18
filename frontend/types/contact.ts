export type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  company?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ContactPayload = Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>;

export type PaginatedContacts = {
  data: Contact[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
};
