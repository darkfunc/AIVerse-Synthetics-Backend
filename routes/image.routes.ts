import { Router } from 'express';
import {
  createImage,
  deleteImage,
  getImageById,
  getUserImages,
} from '../controllers/image.controller';
import { Auth } from '../middlewares/auth.middleware';

const imageRouter: Router = Router();

// Route to create and store an image.
imageRouter.post('/create', Auth, createImage);

// Route to find an image by its ID.
imageRouter.post('/find', Auth, getImageById);

// Route to delete an image by its ID.
imageRouter.delete('/delete', Auth, deleteImage);

// Route to get all images associated with the authenticated user.
imageRouter.get('/all', Auth, getUserImages);

export { imageRouter };
