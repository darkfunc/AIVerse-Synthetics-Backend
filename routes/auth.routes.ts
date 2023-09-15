import { Router } from 'express';
import {
  LoginUser,
  Me,
  createUser,
  deleteUser,
  updateUser,
} from '../controllers/user.controller';
import { Auth } from '../middlewares/auth.middleware';

const authRouter: Router = Router();

// Route to handle user login.
authRouter.post('/login', LoginUser);

// Route to handle user signup.
authRouter.post('/signup', createUser);

// Route to delete the authenticated user's account,
authRouter.delete('/delete', Auth, deleteUser);

// Route to get information about the authenticated user,
authRouter.get('/me', Auth, Me);

// Route to update the authenticated user's information,
authRouter.patch('/update', Auth, updateUser);

export { authRouter };
