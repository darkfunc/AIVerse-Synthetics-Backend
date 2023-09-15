import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/config';

// Middleware to check if the user is authenticated.
const Auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Extract the JWT token from the request headers.
    let token: string = req.headers.authorization || '';
    token = token.trim();
    const jwtSecret = process.env.JWT_SECRET || '';

    const decoded: any = jwt.verify(token, jwtSecret);

    // Check if the decoded token contains an email.
    if (!decoded.email) {
      return res.status(409).json({ message: 'unauthorized' });
    }

    const user = await prisma.users.findUnique({
      where: {
        email: decoded.email,
      },
    });

    //Check if the user doesn't exist.
    if (!user) {
      return res.status(401).json({ message: "user doesn't exist" });
    }

    // Attach an object to the request which contains user information.
    //@ts-ignore
    req.user = { id: user.id.toString(), name: user.name, email: user.email };
    next();
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(409).json({ message: 'Unauthorized' });
  }
};

export { Auth };
