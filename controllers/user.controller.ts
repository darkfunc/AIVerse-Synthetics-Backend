import { Request, Response } from "express";
import { compare, hash } from "bcrypt"
import { sign } from "jsonwebtoken";
import { prisma } from "../config/config";
import { promises } from "fs";
import path from "path";

const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Invalid body form" });
    }

    const user = await prisma.users.findUnique({
      where: {
        email
      }
    });

    if (user) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const hashedPassword = await hash(password, 10);

    await prisma.users.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    });

    return res.status(201).json({ message: 'User created successfully' });
  } catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
}


const LoginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Invalid body form" });
    }

    const user = await prisma.users.findUnique({
      where: {
        email
      }
    })

    if (!user) {
      return res.status(409).json({ message: 'User doesn\'t exist' });
    }

    const isPasswordValid = await compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(409).json({ message: 'Unauthorized' });
    }

    const token = sign({
      id: user.id,
      email: user.email
    }, process.env.JWT_SECRET || "", { expiresIn: '6h' });

    return res.status(200).json({ message: 'User authenticated successfully', data: { id: user.id, email: user.email, token } });
  } catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
}

const deleteUser = async (req: Request, res: Response) => {
  try {
    //@ts-ignore
    const { id, email } = req.user;
    await prisma.texts.deleteMany({
      where:{
        userId:parseInt(id)
      }
    })
    const images = await prisma.images.findMany({
      where:{
        userId:parseInt(id)
      }
    })
    if(images){
       if(Array.isArray(images)){
            images.forEach(async(image)=>{
              if(!image)return;
              //@ts-ignore
              await promises.rm(path.join(__dirname.split("controllers").join(""),`public/download/${req.user.id}/${image.content}`)).catch((err)=>{
                if(err.code=="ENOENT"){
                  return
                }else{
                  throw new Error(err)
                }
              })
              await prisma.images.delete({
                where:{
                  id:image.id
                }
              })
            })
       }
       else{
        await prisma.images.delete({
          where:{
            //@ts-ignore
            id:images.id
          }
        })
       }
    }
    await prisma.users.delete({
      where: {
        id: parseInt(id),
        email: email.trim()
      }
    });
   
    return res.status(200).json({ message: 'Your account deleted successfully' });
  } catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
}

const updateUser = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    //@ts-ignore
    const {id} = req.user

    if (!name) {
      return res.status(400).json({ message: "Invalid body form" });
    }

    await prisma.users.update({
      where:{
        id:parseInt(id)
      },
      data:{
        name
      }
    })
    return res.status(200).json({ message: 'Your account details updated successfully' });
  } catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
}


const Me = async (req: Request, res: Response) => {
  try {
    //@ts-ignore
    return res.status(200).json(req.user)
  }
  catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(501).json({ message: 'internal server error' })
  }
}

export { createUser, LoginUser, updateUser, deleteUser, Me }