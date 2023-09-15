import { Router } from 'express';
import {
  createText,
  deleteText,
  getTextById,
  getTextByUserId,
} from '../controllers/text.controller';
import { Auth } from '../middlewares/auth.middleware';

const textRouter: Router = Router();

// Route to create and store a text.
textRouter.post('/create', Auth, createText);

// Route to find a text by its ID.
textRouter.post('/find', Auth, getTextById);

// Route to delete a text by its ID.
textRouter.delete('/delete', Auth, deleteText);

// Route to get all texts associated with the authenticated user.
textRouter.get('/all', Auth, getTextByUserId);

export { textRouter };
