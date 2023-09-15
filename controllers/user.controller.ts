import { Request, Response } from 'express';
import { compare, hash } from 'bcrypt';
import { sign } from 'jsonwebtoken';
import { prisma } from '../config/config';
import { promises } from 'fs';
import path from 'path';

// Create a new user and store their information in the database.
const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    // Check if required fields are missing.
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Invalid body form' });
    }

    const user = await prisma.users.findUnique({
      where: {
        email,
      },
    });

    // Check if if the user already exists.
    if (user) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const hashedPassword = await hash(password, 10);

    await prisma.users.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    return res.status(201).json({ message: 'User created successfully' });
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Log in a user by verifying their credentials and providing a JWT token.
const LoginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Check if required fields are missing.
    if (!email || !password) {
      return res.status(400).json({ message: 'Invalid body form' });
    }

    const user = await prisma.users.findUnique({
      where: {
        email,
      },
    });

    // Check if the user doesn't exist.
    if (!user) {
      return res.status(409).json({ message: "User doesn't exist" });
    }

    const isPasswordValid = await compare(password, user.password);

    if (!isPasswordValid) {
      // Check if the password is incorrect.
      return res.status(409).json({ message: 'Unauthorized' });
    }

    // Generate a JWT token and return it with user data if authentication is successful.
    const token = sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET || '',
      { expiresIn: '6h' },
    );

    return res
      .status(200)
      .json({
        message: 'User authenticated successfully',
        data: { id: user.id, email: user.email, token },
      });
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete a user's account, including associated texts and images.
const deleteUser = async (req: Request, res: Response) => {
  try {
    //@ts-ignore
    const { id, email } = req.user;

    // Delete associated text content of the user.
    await prisma.texts.deleteMany({
      where: {
        userId: parseInt(id),
      },
    });

    // Find and delete associated images.
    const images = await prisma.images.findMany({
      where: {
        userId: parseInt(id),
      },
    });
    if (images) {
      if (Array.isArray(images)) {
        images.forEach(async (image) => {
          if (!image) return;
          // Remove image files from the file system.
          await promises
            .rm(
              path.join(
                __dirname.split('controllers').join(''),
                //@ts-ignore
                `public/download/${req.user.id}/${image.content}`,
              ),
            )
            .catch((err) => {
              if (err.code == 'ENOENT') {
                return;
              } else {
                throw new Error(err);
              }
            });
          await prisma.images.delete({
            where: {
              id: image.id,
            },
          });
        });
      } else {
        await prisma.images.delete({
          where: {
            //@ts-ignore
            id: images.id,
          },
        });
      }
    }

    // Delete the user's account.
    await prisma.users.delete({
      where: {
        id: parseInt(id),
      },
    });

    return res
      .status(200)
      .json({ message: 'Your account deleted successfully' });
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Update user account name.
const updateUser = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    //@ts-ignore
    const { id } = req.user;

    // Check if required fields are missing.
    if (!name) {
      return res.status(400).json({ message: 'Invalid body form' });
    }

    await prisma.users.update({
      where: {
        id: parseInt(id),
      },
      data: {
        name,
      },
    });

    return res
      .status(200)
      .json({ message: 'Your account details updated successfully' });
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Retrieve user information based on the token (authentication).
const Me = async (req: Request, res: Response) => {
  try {
    //@ts-ignore
    return res.status(200).json(req.user);
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(501).json({ message: 'Internal server error' });
  }
};

export { createUser, LoginUser, updateUser, deleteUser, Me };
