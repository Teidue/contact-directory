import { Router } from 'express';
import {
  createContactHandler,
  deleteContactHandler,
  getContactHandler,
  listContactsHandler,
  updateContactHandler,
} from '../controllers/contactController';

const router = Router();

router.get('/', listContactsHandler);
router.get('/:id', getContactHandler);
router.post('/', createContactHandler);
router.put('/:id', updateContactHandler);
router.delete('/:id', deleteContactHandler);

export default router;
