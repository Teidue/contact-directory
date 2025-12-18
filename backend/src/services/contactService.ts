import { Prisma } from '@prisma/client';
import prisma from '../lib/prisma';

type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  company?: string;
};

type ListParams = {
  search?: string;
  page: number;
  pageSize: number;
};

export async function listContacts({ search, page, pageSize }: ListParams) {
  const where: Prisma.ContactWhereInput | undefined = search
    ? {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
          { phone: { contains: search, mode: 'insensitive' } },
          { company: { contains: search, mode: 'insensitive' } },
        ],
      }
    : undefined;

  const total = await prisma.contact.count({ where });
  const pageCount = Math.ceil(total / pageSize);
  const currentPage = pageCount === 0 ? 1 : Math.min(page, pageCount);
  const skip = pageCount === 0 ? 0 : (currentPage - 1) * pageSize;

  const data = await prisma.contact.findMany({
    where,
    orderBy: [
      { name: 'asc' },
      { id: 'asc' },
    ],
    skip,
    take: pageSize,
  });

  return {
    data,
    total,
    page: currentPage,
    pageSize,
    pageCount,
  };
}

export async function getContact(id: number) {
  return prisma.contact.findUnique({ where: { id } });
}

export async function createContact(payload: ContactPayload) {
  return prisma.contact.create({ data: payload });
}

export async function updateContact(id: number, payload: ContactPayload) {
  return prisma.contact.update({ where: { id }, data: payload });
}

export async function deleteContact(id: number) {
  return prisma.contact.delete({ where: { id } });
}
