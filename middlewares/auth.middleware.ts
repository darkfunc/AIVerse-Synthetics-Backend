import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import { prisma } from "../config/config";

const Auth = async (req: Request, res: Response, next: NextFunction) => {
  try {

    let token: string = req.headers.authorization || ""
    token = token.trim()
    const jwtSecret = process.env.JWT_SECRET || ""

    const decoded: any = jwt.verify(token, jwtSecret)

    if (!decoded.email) {
      return res.status(409).json({ message: 'unauthorized' })
    }

    const user = await prisma.users.findUnique({
      where: {
        email: decoded.email
      }
    })

    if (!user) {
      return res.status(401).json({ message: 'user doesn\'t exsists' })
    }

    //@ts-ignore
    req.user = { id: user.id.toString(), name: user.name, email: user.email }
    next()
  }
  catch (err:any) {
    console.log(`!- ${err.message}`)
    return res.status(409).json({message:"Unauthorized"})
  }
}

export { Auth }