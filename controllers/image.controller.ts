import { Request, Response } from "express";
import { openai, prisma } from "../config/config";
import { Download } from "../libs/download.lib";
import { promises } from "fs";
import path from "path";

const createImage = async (req: Request, res: Response) => {
  try {
    const { prompt }:any = req.body
    if (!prompt) {
      return res.status(400).json({ message: "Invalid body form" });
    }

    const openaiResponse = await openai.images.generate({
      prompt: prompt,
      //@ts-ignore
      user: req.user.name,
      size: "1024x1024",
      n: 1,
      response_format: "url",
    })
    if(!openaiResponse.data){
      return res.status(400).json({ message: 'bad request' });
    }
    //@ts-ignore
    const isImageDownloaded = await Download(openaiResponse.data[0].url, req.user.id.toString(), prompt.split(" ").join("-"))
    if(!isImageDownloaded){
      return res.status(501).json({message:"unable to generate your image"})
    }
    const image = await prisma.images.create({data:{
       prompt,
       //@ts-ignore
       content:isImageDownloaded,
       //@ts-ignore
       userId:parseInt(req.user.id),
       createdAt:new Date()
    }})
    return res.status(201).json(image)
  }
  catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
}

const getUserImages = async (req: Request, res: Response) => {
  try {
    const userImages = await prisma.images.findMany({
      where:{
        //@ts-ignore
        userId:parseInt(req.user.id)
      }
    })

    return res.status(200).json(userImages)
  }
  catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
}

const getImageById = async (req: Request, res: Response) => {
  try {
    const {id} = req.body;
    
    if(!id){
      return res.status(400).json({ message: "Invalid body form" });
    }

    const userImage = await prisma.images.findUnique({
      where:{
        id:parseInt(id)
      }
    })
    if(!userImage){
      return res.status(404).json({message:"image doesn't exsists"})
    }
    //@ts-ignore
    return res.status(200).json({...userImage, content:`${process.env.HOST}${process.env.PORT}/public/${req.user.id}/${userImage?.content}`})
  }
  catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
}

const deleteImage = async (req: Request, res: Response) => {
  try {
    const {id} = req.body;
    
    if(!id){
      return res.status(400).json({ message: "Invalid body form" });
    }

    const userImage = await prisma.images.findUnique({
      where:{
        id:parseInt(id),
      }
    })

    if (!userImage) {
      return res.status(404).json({ message: "Image not found" });
    }

    //@ts-ignore
    await promises.rm(path.join(__dirname.split("controllers").join(""),`public/download/${req.user.id}/${userImage.content}`))
    await prisma.images.delete({
      where:{
        id:parseInt(id),
      }
    })
    return res.status(200).json({message:"image deleted"})
  }
  catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
}

export{createImage,getUserImages, getImageById, deleteImage}