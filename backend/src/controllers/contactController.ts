import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import {
  createContact,
  deleteContact,
  getContact,
  listContacts,
  updateContact,
} from '../services/contactService';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(120),
  email: z
    .string()
    .trim()
    .email()
    .max(180),
  phone: z
    .string()
    .trim()
    .min(3)
    .max(40),
  company: z
    .string()
    .trim()
    .max(180)
    .optional()
    .transform((val) => (val === '' ? undefined : val)),
});

const querySchema = z.object({
  q: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(12),
});

function extractId(param: string) {
  const id = Number(param);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function listContactsHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { q, page, pageSize } = querySchema.parse(req.query);
    const contacts = await listContacts({ search: q, page, pageSize });
    res.json(contacts);
  } catch (err) {
    next(err);
  }
}

export async function getContactHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const id = extractId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid id' });
    }
    const contact = await getContact(id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    res.json(contact);
  } catch (err) {
    next(err);
  }
}

export async function createContactHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const payload = contactSchema.parse(req.body);
    const created = await createContact(payload);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function updateContactHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const id = extractId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid id' });
    }
    const payload = contactSchema.parse(req.body);
    const updated = await updateContact(id, payload);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteContactHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const id = extractId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid id' });
    }
    await deleteContact(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
